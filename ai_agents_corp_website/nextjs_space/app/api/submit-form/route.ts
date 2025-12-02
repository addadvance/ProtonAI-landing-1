import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request?.json?.();
    const { name, email, company, phone, product, message } = body ?? {};

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Имя и email обязательны' },
        { status: 400 }
      );
    }

    const submission = await prisma?.formSubmission?.create?.({
      data: {
        name: name ?? '',
        email: email ?? '',
        company: company ?? null,
        phone: phone ?? null,
        product: product ?? null,
        message: message ?? null,
      },
    });

    return NextResponse.json(
      { success: true, id: submission?.id ?? '' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Form submission error:', error);
    return NextResponse.json(
      { error: 'Ошибка при сохранении данных' },
      { status: 500 }
    );
  }
}