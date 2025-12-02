"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Услуги', href: '#services' },
    { name: 'Продукты', href: '#products' },
    { name: 'О нас', href: '/about' },
    { name: 'Кейсы', href: '/cases' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-cyan-400" />
            <span className="text-xl font-bold text-gradient">ProtonAI</span>
          </Link>
        </div>
        
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="sr-only">Открыть меню</span>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation?.map?.((item) => (
            <Link
              key={item?.name ?? ''}
              href={item?.href ?? '#'}
              className="text-sm font-semibold leading-6 text-foreground hover:text-cyan-400 transition-colors"
            >
              {item?.name ?? ''}
            </Link>
          )) ?? []}
        </div>
        
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link href="#contact">
            <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700">
              Обсудить проект
            </Button>
          </Link>
        </div>
      </nav>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden">
          <div className="space-y-2 px-4 pb-4 pt-2">
            {navigation?.map?.((item) => (
              <Link
                key={item?.name ?? ''}
                href={item?.href ?? '#'}
                className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-foreground hover:bg-muted"
                onClick={() => setIsMenuOpen(false)}
              >
                {item?.name ?? ''}
              </Link>
            )) ?? []}
            <Link href="#contact" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700">
                Обсудить проект
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}