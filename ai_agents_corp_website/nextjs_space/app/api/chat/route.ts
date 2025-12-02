import { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request?.json?.();
    const { messages } = body ?? {};

    if (!messages || !Array.isArray(messages)) {
      return new Response('Invalid request', { status: 400 });
    }

    const systemMessage = {
      role: 'system',
      content: `Ты — интеллектуальный ассистент компании ProtonAI. Мы разрабатываем автономные AI-агенты для B2B закупок, продаж и управления данными.

Наши услуги:
1. B2B закупки и продажи - агенты ведут переговоры с другими агентами
2. Автоматизация клиентского сервиса - полная замена первой линии
3. Работа с данными - автономное внесение и актуализация данных в CRM/ERP

Готовые продукты:
1. Автоматизация 1С
2. ИИ-онбординг для посетителей сайта
3. Анализатор видимости для ИИ-поиска

Философия: Agent-to-Agent экономика, где агенты взаимодействуют напрямую, исключая человеческий фактор.

Отвечай дружелюбно, профессионально. Помогай посетителям понять, как AI-агенты могут решить их бизнес-задачи. Контакт: v222314299@gmail.com`,
    };

    const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages: [systemMessage, ...messages],
        stream: true,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response?.ok) {
      throw new Error('Failed to get response from AI');
    }

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response?.body?.getReader?.();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();

        try {
          while (true) {
            const { done, value } = await reader?.read?.() ?? { done: true, value: undefined };
            if (done) break;
            const chunk = decoder?.decode?.(value);
            controller?.enqueue?.(encoder?.encode?.(chunk));
          }
        } catch (error) {
          console.error('Stream error:', error);
          controller?.error?.(error);
        } finally {
          controller?.close?.();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response('Error processing request', { status: 500 });
  }
}