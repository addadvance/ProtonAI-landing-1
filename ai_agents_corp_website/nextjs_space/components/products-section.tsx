"use client";

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FileCode, Users, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import ProductModal from './product-modal';

interface ProductsSectionProps {
  content: string;
}

export default function ProductsSection({ content }: ProductsSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const products = [
    {
      icon: FileCode,
      title: 'Автоматизация 1С',
      description: 'AI-агент для автоматического ввода и актуализации данных в 1С. Распознает документы, проверяет корректность и вносит изменения без ошибок.',
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Users,
      title: 'Быстрый ИИ-онбординг для посетителей',
      description: 'Интеллектуальный ассистент, который проводит новых пользователей по вашему продукту, отвечает на вопросы и помогает начать работу.',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: Search,
      title: 'Анализатор видимости для ИИ-поиска',
      description: 'Инструмент для проверки того, как AI-поисковики (ChatGPT, Perplexity) видят ваш бизнес. Получите рекомендации по улучшению видимости.',
      gradient: 'from-green-500 to-teal-600',
    },
  ];

  const lines = content?.split?.('\n') ?? [];
  const title = lines?.find?.(l => l?.startsWith?.('# '))?.slice?.(2) ?? '';

  return (
    <>
      <section id="products" ref={ref} className="py-24 bg-card/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
              {title}
            </h2>
            <p className="text-lg text-muted-foreground">
              Решения, которые можно интегрировать прямо сейчас
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products?.map?.((product, index) => {
              const Icon = product?.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="p-8 rounded-lg bg-card border border-border card-glow flex flex-col"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-br ${product?.gradient ?? ''} mb-6`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-foreground">
                    {product?.title ?? ''}
                  </h3>
                  <p className="text-muted-foreground mb-6 flex-grow">
                    {product?.description ?? ''}
                  </p>
                  <Button
                    onClick={() => setSelectedProduct(product?.title ?? '')}
                    className={`w-full bg-gradient-to-r ${product?.gradient ?? ''} hover:opacity-90`}
                  >
                    Узнать больше
                  </Button>
                </motion.div>
              );
            }) ?? []}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <ProductModal
          productName={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}