import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { HttpError } from "@/lib/HttpError";
import { handleError } from "@/lib/handleError";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-09-30.endive",
  typescript: true,
});

export async function POST() {
  try {
    const user = await getCurrentUser();

    if (!user.cart || user.cart.items.length === 0)
      throw new HttpError(404, "Cart is empty");

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] =
      user.cart.items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.product.name,
            images: [item.product.imageUrl],
          },

          unit_amount: item.product.price,
        },
        quantity: item.quantity,
      }));

    const session = await stripe.checkout.sessions.create({
      allowed_payment_method_types: ["card"],
      mode: "payment",
      line_items,
      customer_email: user.email,
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart?canceled=true`,
    });

    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch (error) {
    return handleError(error, "[STRIPE_CHECKOUT_ERROR]");
  }
}
