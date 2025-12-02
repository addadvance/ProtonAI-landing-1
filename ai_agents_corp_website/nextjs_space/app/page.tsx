import HeroSection from '@/components/hero-section';
import PhilosophySection from '@/components/philosophy-section';
import ServicesSection from '@/components/services-section';
import ProductsSection from '@/components/products-section';
import ContactSection from '@/components/contact-section';
import { getMarkdownContent } from '@/lib/markdown';

export default async function Home() {
  const heroContent = await getMarkdownContent('hero.md');
  const philosophyContent = await getMarkdownContent('philosophy.md');
  const servicesContent = await getMarkdownContent('services.md');
  const productsContent = await getMarkdownContent('products.md');

  const heroLines = heroContent?.split?.('\n') ?? [];
  const title = heroLines?.find?.(l => l?.startsWith?.('# '))?.slice?.(2) ?? '';
  const subtitle = heroLines?.find?.(l => l?.length > 0 && !l?.startsWith?.('#'))?.trim?.() ?? '';

  return (
    <>
      <HeroSection title={title} subtitle={subtitle} />
      <PhilosophySection content={philosophyContent} />
      <ServicesSection content={servicesContent} />
      <ProductsSection content={productsContent} />
      <ContactSection />
    </>
  );
}
