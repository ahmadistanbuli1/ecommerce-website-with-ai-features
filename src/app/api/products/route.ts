import { NextResponse } from "next/server";
import { getActiveProducts } from "@/services/product.server";
import { handleError } from "@/lib/handleError";

export async function GET() {
  try {
    const products = await getActiveProducts();
    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    return handleError(error, "[GET_PRODUCTS_ERROR]");
  }
}
