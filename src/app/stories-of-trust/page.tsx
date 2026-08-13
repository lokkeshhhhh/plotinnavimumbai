import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { testimonials } from '@/content/testimonials';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Stories of Trust | PlotInNaviMumbai',
  description:
    'Client experiences and honest stories of property acquisition across Navi Mumbai. No fabricated reviews.',
};

export default function StoriesOfTrustPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Stories of trust' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>TESTIMONIALS & EXPERIENCES</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              Stories of trust
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch]">
              Real feedback from families and investors who navigated their land purchases with our advisory.
            </p>
          </div>
        </Container>
      </Section>

      {/* Testimonials Body / Designed Empty State */}
      <Section tone="paper" className="py-20">
        <Container>
          <div className="max-w-2xl mx-auto">
            {testimonials.length === 0 ? (
              <Reveal>
                <div className="bg-panel p-8 sm:p-12 rounded-[var(--radius-lg)] border border-line">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-canopy mb-6">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-medium text-ink mb-4">
                    Collecting authentic stories
                  </h2>
                  <p className="font-sans text-base sm:text-lg text-ink/85 leading-relaxed mb-8">
                    We&apos;re collecting these properly — with permission, in people&apos;s own words, and only from people we&apos;ve actually worked with. Rather than fill this page with something invented, we&apos;ve left it as it is until we have the real thing.
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 bg-canopy hover:bg-moss text-white px-6 py-3 rounded-[var(--radius)] text-sm font-medium transition-colors"
                    >
                      <span>Talk to us directly instead</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <WhatsAppButton
                      message={waMessages.general()}
                      variant="outline"
                      source="stories_of_trust_empty_state"
                      label="Connect on WhatsApp"
                    />
                  </div>
                </div>
              </Reveal>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-8 bg-white rounded-[var(--radius-lg)] border border-line">
                    <p className="italic font-sans text-base text-ink mb-4">&quot;{t.quote}&quot;</p>
                    <p className="font-display font-medium text-base text-ink">{t.name}</p>
                    <p className="font-mono text-xs text-muted">{t.location}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Container>
      </Section>
    </main>
  );
}
