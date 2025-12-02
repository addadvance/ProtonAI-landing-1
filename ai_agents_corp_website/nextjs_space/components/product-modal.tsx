"use client";

import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

interface ProductModalProps {
  productName: string;
  onClose: () => void;
}

export default function ProductModal({ productName, onClose }: ProductModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          product: productName,
        }),
      });

      if (response?.ok) {
        toast.success('Заявка отправлена! Мы свяжемся с вами.');
        
        // Open Gmail compose window
        const subject = encodeURIComponent(`Запрос о продукте: ${productName}`);
        const body = encodeURIComponent(
          `Имя: ${formData?.name ?? ''}\nКомпания: ${formData?.company ?? ''}\nТелефон: ${formData?.phone ?? ''}\n\nЗдравствуйте,\n\nМеня интересует ваш продукт "${productName}". Пожалуйста, свяжитесь со мной для обсуждения деталей.\n\nС уважением,\n${formData?.name ?? ''}`
        );
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=v222314299@gmail.com&su=${subject}&body=${body}`,
          '_blank'
        );

        onClose?.();
        setFormData({ name: '', email: '', company: '', phone: '' });
      } else {
        toast.error('Ошибка при отправке заявки');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Ошибка при отправке заявки');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative w-full max-w-md bg-card border border-border rounded-lg p-8 card-glow"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-2xl font-bold mb-2 text-gradient">{productName}</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Оставьте свои данные, и мы свяжемся с вами для обсуждения деталей
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
              Имя *
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData?.name ?? ''}
              onChange={(e) => setFormData({ ...formData, name: e?.target?.value ?? '' })}
              className="w-full px-4 py-2 rounded-md bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
              Email *
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData?.email ?? ''}
              onChange={(e) => setFormData({ ...formData, email: e?.target?.value ?? '' })}
              className="w-full px-4 py-2 rounded-md bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-medium mb-2 text-foreground">
              Компания
            </label>
            <input
              id="company"
              type="text"
              value={formData?.company ?? ''}
              onChange={(e) => setFormData({ ...formData, company: e?.target?.value ?? '' })}
              className="w-full px-4 py-2 rounded-md bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
              Телефон
            </label>
            <input
              id="phone"
              type="tel"
              value={formData?.phone ?? ''}
              onChange={(e) => setFormData({ ...formData, phone: e?.target?.value ?? '' })}
              className="w-full px-4 py-2 rounded-md bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700"
          >
            {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Отправляя заявку, вы соглашаетесь с{' '}
            <a href="/privacy" className="text-cyan-400 hover:underline">
              политикой конфиденциальности
            </a>
          </p>
        </form>
      </motion.div>
    </div>
  );
}