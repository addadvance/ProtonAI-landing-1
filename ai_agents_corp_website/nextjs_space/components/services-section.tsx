"use client";

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShoppingCart, Headphones, Database } from 'lucide-react';

interface ServicesSectionProps {
  content: string;
}

export default function ServicesSection({ content }: ServicesSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: ShoppingCart,
      title: 'B2B закупки и продажи',
      description: 'Агенты ведут переговоры с агентами других компаний, согласовывают условия, оформляют сделки без участия человека.',
    },
    {
      icon: Headphones,
      title: 'Автоматизация клиентского сервиса',
      description: 'Полная замена первой линии поддержки. Агент не просто отвечает на вопросы — он решает проблемы клиентов автономно.',
    },
    {
      icon: Database,
      title: 'Работа с данными',
      description: 'Автономное внесение и актуализация данных в CRM и ERP. Агент анализирует источники, проверяет корректность и обновляет системы без участия человека.',
    },
  ];

  const lines = content?.split?.('\n') ?? [];
  const title = lines?.find?.(l => l?.startsWith?.('# '))?.slice?.(2) ?? '';

  return (
    <section id="services" ref={ref} className="py-24 bg-background">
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
            Мы создаем AI-решения, которые действительно работают
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services?.map?.((service, index) => {
            const Icon = service?.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="p-8 rounded-lg bg-card border border-border card-glow hover:scale-105 transition-transform"
              >
                <Icon className="h-16 w-16 text-cyan-400 mb-6" />
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  {service?.title ?? ''}
                </h3>
                <p className="text-muted-foreground">
                  {service?.description ?? ''}
                </p>
              </motion.div>
            );
          }) ?? []}
        </div>
      </div>
    </section>
  );
}