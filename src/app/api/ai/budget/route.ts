import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import { prisma } from '@/lib/prisma';
import { budgetFormSchema } from '@/validations/budget.schema';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: userId },
      select: { id: true },
    });

    if (!dbUser) {
      return NextResponse.json(
        { error: 'User record not found' },
        { status: 404 },
      );
    }

    const body = await req.json();
    const parsedData = budgetFormSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        { error: 'Invalid input data', details: parsedData.error },
        { status: 400 },
      );
    }

    const { budget, categories, prompt } = parsedData.data;
    const budgetInCents = budget * 100;

    const availableProducts = await prisma.product.findMany({
      where: {
        isActive: true,
        category: { in: categories },
        price: { lte: budgetInCents },
      },
      select: {
        id: true,
        name: true,
        price: true,
        category: true,
        tags: true,
      },
    });

    if (availableProducts.length === 0) {
      return NextResponse.json(
        {
          error:
            'No products found in our store matching these categories and budget.',
        },
        { status: 404 },
      );
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-3.5-flash-lite',
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            selectedItems: {
              type: SchemaType.ARRAY,
              description:
                "List of selected products that fit the user's budget and needs.",
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  productId: {
                    type: SchemaType.STRING,
                    description:
                      'The exact ID of the product from the provided list.',
                  },
                  quantity: {
                    type: SchemaType.INTEGER,
                    description: 'Quantity of this product to buy (usually 1).',
                  },
                  reasoning: {
                    type: SchemaType.STRING,
                    description:
                      'Short explanation of why this product was chosen for the user.',
                  },
                },
                required: ['productId', 'quantity', 'reasoning'],
              },
            },
          },
          required: ['selectedItems'],
        },
      },
    });

    const storeCatalogText = availableProducts
      .map(
        (p) =>
          `- ID: ${p.id} | Name: ${p.name} | Price: $${p.price / 100} | Tags: ${p.tags.join(', ')}`,
      )
      .join('\n');

    const systemInstruction = `
  You are an expert AI Shopping Assistant.
  User's Request: "${prompt}"
  Target Maximum Budget: $${budget}

  Here is the ONLY available inventory in the store:
  ${storeCatalogText}

  RULES:
  1. ONLY select products from the provided inventory list. Do not invent products.
  2. The total sum of (Price * Quantity) MUST BE LESS THAN OR EQUAL TO $${budget}.
  3. You MUST select at least one product. NEVER return an empty list.
  4. If no product matches the request perfectly, select the closest matching ones.
  5. Use the exact "ID" value from the inventory for productId.
`;

    const result = await model.generateContent(systemInstruction);
    let responseText = result.response.text();

    responseText = responseText
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    type GeminiResponse = {
      selectedItems: {
        productId: string;
        quantity: number;
        reasoning: string;
      }[];
    };

    console.log('[AI RAW]:', responseText);

    const aiData = JSON.parse(responseText) as GeminiResponse;

    if (!aiData.selectedItems || aiData.selectedItems.length === 0) {
      return NextResponse.json(
        {
          error: 'AI could not find a suitable combination within the budget.',
        },
        { status: 400 },
      );
    }

    let calculatedTotalCents = 0;
    const validatedItems = [];

    for (const item of aiData.selectedItems) {
      const product = availableProducts.find((p) => p.id === item.productId);
      if (product) {
        calculatedTotalCents += product.price * item.quantity;
        validatedItems.push({
          productId: product.id,
          quantity: item.quantity,
          priceAtSuggestion: product.price,
          aiReasoning: item.reasoning,
        });
      }
    }

    if (calculatedTotalCents > budgetInCents) {
      return NextResponse.json(
        {
          error:
            'AI generated a bundle that exceeded your budget. Please try again or increase the budget.',
        },
        { status: 422 },
      );
    }

    const newBudgetPlan = await prisma.budgetPlan.create({
      data: {
        userId: dbUser.id,
        title: `AI Plan: ${prompt.substring(0, 30)}...`,
        promptContext: prompt,
        maxBudget: budgetInCents,
        status: 'DRAFT',
        items: {
          create: validatedItems,
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return NextResponse.json({ plan: newBudgetPlan }, { status: 201 });
  } catch (error) {
    console.error('[AI_BUDGET_ERROR]:', error);
    return NextResponse.json(
      { error: 'Failed to process AI budget request.' },
      { status: 500 },
    );
  }
}
