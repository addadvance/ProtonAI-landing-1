"use client";

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response?.ok) {
        toast.success('Спасибо! Мы свяжемся с вами в ближайшее время.');
        
        // Open Gmail compose window
        const subject = encodeURIComponent('Обсуждение проекта - ProtonAI');
        const body = encodeURIComponent(
          `Имя: ${formData?.name ?? ''}\nКомпания: ${formData?.company ?? ''}\nТелефон: ${formData?.phone ?? ''}\n\nСообщение:\n${formData?.message ?? ''}`
        );
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=v222314299@gmail.com&su=${subject}&body=${body}`,
          '_blank'
        );

        setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      } else {
        toast.error('Ошибка при отправке сообщения');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Ошибка при отправке сообщения');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4">
            Обсудим ваш проект
          </h2>
          <p className="text-lg text-muted-foreground">
            Свяжитесь с нами, чтобы узнать, как AI-агенты могут трансформировать ваш бизнес
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                  Имя *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData?.name ?? ''}
                  onChange={(e) => setFormData({ ...formData, name: e?.target?.value ?? '' })}
                  className="w-full px-4 py-3 rounded-md bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div className="relative">
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                  Email *
                </label>
                <Mail className="absolute left-3 top-[42px] h-5 w-5 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  required
                  value={formData?.email ?? ''}
                  onChange={(e) => setFormData({ ...formData, email: e?.target?.value ?? '' })}
                  className="w-full pl-12 pr-4 py-3 rounded-md bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div className="relative">
                <label htmlFor="company" className="block text-sm font-medium mb-2 text-foreground">
                  Компания
                </label>
                <Building className="absolute left-3 top-[42px] h-5 w-5 text-muted-foreground" />
                <input
                  id="company"
                  type="text"
                  value={formData?.company ?? ''}
                  onChange={(e) => setFormData({ ...formData, company: e?.target?.value ?? '' })}
                  className="w-full pl-12 pr-4 py-3 rounded-md bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div className="relative">
                <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
                  Телефон
                </label>
                <Phone className="absolute left-3 top-[42px] h-5 w-5 text-muted-foreground" />
                <input
                  id="phone"
                  type="tel"
                  value={formData?.phone ?? ''}
                  onChange={(e) => setFormData({ ...formData, phone: e?.target?.value ?? '' })}
                  className="w-full pl-12 pr-4 py-3 rounded-md bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                  Сообщение
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData?.message ?? ''}
                  onChange={(e) => setFormData({ ...formData, message: e?.target?.value ?? '' })}
                  className="w-full px-4 py-3 rounded-md bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-lg py-6"
              >
                {isSubmitting ? 'Отправка...' : 'Отправить сообщение'}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Отправляя форму, вы соглашаетесь с{' '}
                <a href="/privacy" className="text-cyan-400 hover:underline">
                  политикой конфиденциальности
                </a>
              </p>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="p-6 rounded-lg bg-card border border-border card-glow">
              <h3 className="text-xl font-bold mb-4 text-foreground">
                Почему выбирают нас?
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">✓</span>
                  <span>Экспертиза в AI и автоматизации</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">✓</span>
                  <span>Индивидуальный подход к каждому проекту</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">✓</span>
                  <span>Полная поддержка на всех этапах</span>
                </li>
                <li className="flex items-start">
                  <span className="text-cyan-400 mr-2">✓</span>
                  <span>Измеримые результаты</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-lg bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border border-cyan-500/20">
              <h3 className="text-xl font-bold mb-4 text-foreground">
                Быстрый старт
              </h3>
              <p className="text-muted-foreground mb-4">
                Первый прототип уже через 2 недели. Полное развертывание — от 1 месяца.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}