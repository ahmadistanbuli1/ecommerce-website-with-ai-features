import { unstable_rethrow } from 'next/navigation';
import { NextResponse } from 'next/server';
import { HttpError } from './HttpError';

export const handleError = (error: unknown, context: string) => {
  unstable_rethrow(error);

  if (error instanceof HttpError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  }

  if (error instanceof SyntaxError) {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  console.error(`[${context}]`, error);
  return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
};
