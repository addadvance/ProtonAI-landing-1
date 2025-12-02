import { getMarkdownContent } from '@/lib/markdown';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default async function AboutPage() {
  const content = await getMarkdownContent('about.md');

  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            На главную
          </Button>
        </Link>

        <article className="prose prose-invert max-w-none">
          <div
            className="space-y-6 text-foreground"
            dangerouslySetInnerHTML={{
              __html: content
                ?.replace?.(/^# (.+)$/gm, '<h1 class="text-4xl font-bold mb-6 text-gradient">$1</h1>') ??
                '',
            }}
          />
        </article>

        <div className="mt-12 p-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border border-cyan-500/20">
          <h2 className="text-2xl font-bold mb-4 text-foreground">
            Готовы начать?
          </h2>
          <p className="text-muted-foreground mb-6">
            Свяжитесь с нами, чтобы обсудить, как AI-агенты могут помочь вашему бизнесу
          </p>
          <Link href="/#contact">
            <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700">
              Обсудить проект
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
