import { HttpError } from "./HttpError";
import { NextResponse } from "next/server";

export const handleError = (error: unknown, context: string) => {
  if (error instanceof HttpError)
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );

  if (error instanceof SyntaxError)
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });

  console.error(`[${context}]`, error);
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
};
