import Link from 'next/link';
import { Mail, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-6 w-6 text-cyan-400" />
              <span className="text-lg font-bold text-gradient">ProtonAI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Разработка автономных AI-агентов для бизнеса
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Навигация</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">
                  О компании
                </Link>
              </li>
              <li>
                <Link href="/cases" className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">
                  Кейсы
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">
                  Блог
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Контакты</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" />
              <a href="mailto:v222314299@gmail.com" className="hover:text-cyan-400 transition-colors">
                v222314299@gmail.com
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date()?.getFullYear?.()} ProtonAI. Все права защищены.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-cyan-400 transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-cyan-400 transition-colors">
              Условия использования
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}