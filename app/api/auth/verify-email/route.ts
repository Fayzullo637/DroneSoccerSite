import { NextResponse } from 'next/server';
import { consumeVerifyToken } from '@/lib/verifyTokens';
import { updateUser } from '@/lib/users';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');
    if (!token) return NextResponse.redirect(new URL('/auth/login?verified=invalid', request.url));

    const email = await consumeVerifyToken(token);
    if (!email) return NextResponse.redirect(new URL('/auth/login?verified=invalid', request.url));

    const updated = await updateUser({ email }, { emailVerified: true });
    if (!updated) return NextResponse.redirect(new URL('/auth/login?verified=invalid', request.url));

    return NextResponse.redirect(new URL('/auth/login?verified=true', request.url));
  } catch {
    return NextResponse.redirect(new URL('/auth/login?verified=invalid', request.url));
  }
}
