import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/header';
import Footer from '@/components/footer';
import AIWidget from '@/components/ai-widget';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? 'http://localhost:3000'),
  title: 'ProtonAI - Разработка автономных AI-агентов',
  description:
    'Разработка автономных AI-агентов для B2B закупок, продаж и управления данными. Agent-to-Agent экономика — новая эра автоматизации бизнеса.',
  keywords: [
    'AI агенты',
    'автоматизация бизнеса',
    'B2B автоматизация',
    'CRM автоматизация',
    'ERP интеграция',
    'искусственный интеллект',
    'agent-to-agent',
  ],
  authors: [{ name: 'ProtonAI' }],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: '/',
    siteName: 'ProtonAI',
    title: 'ProtonAI - Разработка автономных AI-агентов',
    description:
      'Разработка автономных AI-агентов для B2B закупок, продаж и управления данными.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ProtonAI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProtonAI - Разработка автономных AI-агентов',
    description:
      'Разработка автономных AI-агентов для B2B закупок, продаж и управления данными.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.nettly.co/hubfs/ai-agents.png',
        name: 'ProtonAI',
        url: 'https://aiagentscorp.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://media.beehiiv.com/cdn-cgi/image/fit=scale-down,format=auto,onerror=redirect,quality=80/uploads/asset/file/8d1208ec-7e65-4312-87ff-cb2b308d722c/image.png',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          email: 'v222314299@gmail.com',
          contactType: 'Клиентская поддержка',
        },
        description:
          'Разработка автономных AI-агентов для B2B закупок, продаж и управления данными',
      },
      {
        '@type': 'Service',
        '@id': 'https://aiagentscorp.com/#service-b2b',
        serviceType: 'B2B закупки и продажи',
        provider: {
          '@id': 'https://aiagentscorp.com/#organization',
        },
        description:
          'Агенты ведут переговоры с агентами других компаний, согласовывают условия, оформляют сделки без участия человека',
      },
      {
        '@type': 'Service',
        '@id': 'https://aiagentscorp.com/#service-support',
        serviceType: 'Автоматизация клиентского сервиса',
        provider: {
          '@id': 'https://aiagentscorp.com/#organization',
        },
        description:
          'Полная замена первой линии поддержки. Агент решает проблемы клиентов автономно',
      },
      {
        '@type': 'Service',
        '@id': 'https://aiagentscorp.com/#service-data',
        serviceType: 'Работа с данными',
        provider: {
          '@id': 'https://aiagentscorp.com/#organization',
        },
        description:
          'Автономное внесение и актуализация данных в CRM и ERP',
      },
      {
        '@type': 'Product',
        '@id': 'https://aiagentscorp.com/#product-1c',
        name: 'Автоматизация 1С',
        description:
          'AI-агент для автоматического ввода и актуализации данных в 1С',
        brand: {
          '@id': 'https://aiagentscorp.com/#organization',
        },
      },
      {
        '@type': 'Product',
        '@id': 'https://aiagentscorp.com/#product-onboarding',
        name: 'ИИ-онбординг для посетителей',
        description:
          'Интеллектуальный ассистент для онбординга новых пользователей',
        brand: {
          '@id': 'https://aiagentscorp.com/#organization',
        },
      },
      {
        '@type': 'Product',
        '@id': 'https://aiagentscorp.com/#product-visibility',
        name: 'Анализатор видимости для ИИ-поиска',
        description:
          'Инструмент для проверки видимости в AI-поисковиках',
        brand: {
          '@id': 'https://aiagentscorp.com/#organization',
        },
      },
    ],
  };

  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter?.className ?? ''}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <AIWidget />
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: 'hsl(var(--card))',
                color: 'hsl(var(--foreground))',
                border: '1px solid hsl(var(--border))',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
