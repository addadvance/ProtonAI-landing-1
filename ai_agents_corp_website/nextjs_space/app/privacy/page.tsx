import { getMarkdownContent } from '@/lib/markdown';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default async function PrivacyPage() {
  const content = await getMarkdownContent('privacy.md');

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
      </div>
    </div>
  );
}
