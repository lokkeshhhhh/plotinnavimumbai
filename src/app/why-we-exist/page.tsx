import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { promises } from '@/content/promises';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Why We Exist | PlotInNaviMumbai',
  description:
    'Why we started an honest, independent property advisory practice for land buyers in Navi Mumbai. Our philosophy, standards, and promise.',
};

export default function WhyWeExistPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Why we exist' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>OUR PHILOSOPHY</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              A plot is not a product. It&apos;s usually somebody&apos;s biggest decision.
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch]">
              We started PlotInNaviMumbai because real estate guidance in India is largely built around sales targets rather than the people making the purchase.
            </p>
          </div>
        </Container>
      </Section>

      {/* The Problem We Noticed */}
      <Section tone="panel" className="py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <div className="mb-3">
                <Eyebrow>THE PROBLEM</Eyebrow>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-6">
                What we observed across Navi Mumbai
              </h2>
              <div className="space-y-4 font-sans text-base sm:text-[1.0625rem] text-ink/85 leading-relaxed">
                <p>
                  Most land buyers aren&apos;t short of options. If you open any portal or walk down a commercial street in Ulwe or Kharghar, you will find hundreds of listings and dozens of brokers promising exponential growth.
                </p>
                <p>
                  Yet almost everyone we spoke to felt uneasy. The quotes were erratic, documentation was handed over without explanation, and artificial deadlines were created to rush signatures before questions could be asked.
                </p>
                <p>
                  When you buy land, you are committing savings built over years. That decision shapes what comes next — whether it is building a family home, starting a commercial venture, or securing long-term capital. That deserves calm, objective care.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* How We Work Differently */}
      <Section tone="paper" className="py-20">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-3">
                <Eyebrow>OUR APPROACH</Eyebrow>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-8">
                Working from your requirement backwards
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-panel rounded-[var(--radius)] border border-line">
                  <h3 className="font-display text-lg font-medium text-ink mb-2">
                    Unbiased Shortlisting
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    We don&apos;t have quotas to fill or inventory to dump. We ask what you are trying to do, and search exclusively for plots that match.
                  </p>
                </div>
                <div className="p-6 bg-panel rounded-[var(--radius)] border border-line">
                  <h3 className="font-display text-lg font-medium text-ink mb-2">
                    Paperwork First
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    We review title records, 7/12 extracts, and zoning regulations before presenting any plot to you.
                  </p>
                </div>
                <div className="p-6 bg-panel rounded-[var(--radius)] border border-line">
                  <h3 className="font-display text-lg font-medium text-ink mb-2">
                    No Manufactured Urgency
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Take weeks or months to discuss with your family. If an opportunity passes, we help you find another.
                  </p>
                </div>
                <div className="p-6 bg-panel rounded-[var(--radius)] border border-line">
                  <h3 className="font-display text-lg font-medium text-ink mb-2">
                    Direct Truth
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    If an area has poor drainage, water connection issues, or unresolved legal paperwork, we tell you immediately.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Letter From Founder */}
      <Section tone="sand" className="py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl mx-auto">
              <div className="mb-4">
                <Eyebrow>A LETTER FROM OUR PRACTICE</Eyebrow>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-6">
                To every family considering land in Navi Mumbai
              </h2>
              <div className="space-y-4 font-sans text-base sm:text-lg text-ink/85 leading-relaxed mb-8">
                <p>
                  Thank you for visiting PlotInNaviMumbai.
                </p>
                <p>
                  When we set out to build this practice, we made a simple rule: we would never tell a client something we didn&apos;t believe ourselves, even if it cost us a deal.
                </p>
                <p>
                  Navi Mumbai is an extraordinary region with massive growth potential — from the Atal Setu connection to the International Airport and CIDCO master planning. But not every parcel of land is equal, and not every plot makes sense for every buyer.
                </p>
                <p>
                  Our goal is simple: to be the most trusted advisor in this corridor. If you have questions or just want an honest second opinion on a plot you&apos;ve seen elsewhere, our doors are always open.
                </p>
              </div>
              <div className="pt-4 border-t border-ink/10">
                <p className="font-display font-medium text-ink text-base">Advisory Leadership</p>
                <p className="font-mono text-xs text-muted">PlotInNaviMumbai Property Practice</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Our Promises Recap */}
      <Section tone="canopy" className="py-20 text-white">
        <Container>
          <Reveal>
            <div className="max-w-2xl mb-12">
              <Eyebrow className="text-sprout [&_span]:border-sprout">OUR COMMITMENT</Eyebrow>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-white mt-2">
                What you can always hold us to
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {promises.map((p) => (
                <div key={p.number} className="flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-sprout shrink-0">{p.number}</span>
                  <p className="font-sans text-sm sm:text-base text-white/90">{p.statement}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="font-sans text-sm text-white/80">
                Have a question or want to discuss an upcoming plot purchase?
              </p>
              <WhatsAppButton
                message={waMessages.consultation()}
                variant="primary"
                source="why_we_exist_footer"
                label="Book a free consultation"
                className="bg-sprout text-ink hover:bg-sprout/90 font-medium shrink-0"
              />
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
