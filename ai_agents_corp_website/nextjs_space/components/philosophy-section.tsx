"use client";

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Brain, Network, TrendingUp, Zap } from 'lucide-react';

interface PhilosophySectionProps {
  content: string;
}

export default function PhilosophySection({ content }: PhilosophySectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    { icon: Brain, text: 'Принимают решения на основе данных' },
    { icon: Network, text: 'Ведут переговоры с другими агентами' },
    { icon: TrendingUp, text: 'Оптимизируют процессы в реальном времени' },
    { icon: Zap, text: 'Обучаются на собственном опыте' },
  ];

  const lines = content?.split?.('\n') ?? [];
  const title = lines?.find?.(l => l?.startsWith?.('# '))?.slice?.(2) ?? '';
  const description = lines?.slice?.(2)?.join?.('\n') ?? '';

  return (
    <section ref={ref} className="py-24 bg-card/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">
            {title}
          </h2>
          <div className="mx-auto max-w-3xl space-y-4 text-muted-foreground">
            {description?.split?.('\n\n')?.map?.((para, i) => (
              <p key={i} className="text-lg">
                {para?.replace?.(/\*\*(.*?)\*\*/g, '$1') ?? ''}
              </p>
            )) ?? []}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features?.map?.((feature, index) => {
            const Icon = feature?.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-lg bg-card border border-border card-glow hover:scale-105 transition-transform"
              >
                <Icon className="h-12 w-12 text-cyan-400 mb-4" />
                <p className="text-sm text-foreground">
                  {feature?.text ?? ''}
                </p>
              </motion.div>
            );
          }) ?? []}
        </div>
      </div>
    </section>
  );
}