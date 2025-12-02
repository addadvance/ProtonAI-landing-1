"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

export default function HeroSection({ title, subtitle }: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-cyan-950/20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 border border-cyan-500/20">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-cyan-400">Agent-to-Agent экономика</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            {title?.split?.('. ')?.map?.((part, index) => (
              <span key={index}>
                {index > 0 && <br />}
                {index === 0 ? (
                  <span className="text-gradient glow-cyan">{part}</span>
                ) : (
                  <span className="text-foreground">{part}</span>
                )}
              </span>
            )) ?? []}
          </h1>
          
          <p className="mx-auto max-w-3xl text-lg md:text-xl text-muted-foreground">
            {subtitle ?? ''}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="#services">
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 group">
                Узнать больше
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#contact">
              <Button size="lg" variant="outline" className="border-cyan-500/50 hover:bg-cyan-500/10">
                Обсудить проект
              </Button>
            </Link>
          </div>
        </motion.div>
        
        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
    </section>
  );
}