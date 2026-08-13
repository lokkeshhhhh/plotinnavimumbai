import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';
import { FileCheck2, Compass, AlertTriangle, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Buying Land in Navi Mumbai: What to Check | PlotInNaviMumbai',
  description:
    'A practical guide to checking land in Navi Mumbai — zoning, documentation, road connectivity, title verification, and common pitfalls.',
};

export default function InvestmentGuidePage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Investment guide' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>DUE DILIGENCE GUIDE</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              Buying land in Navi Mumbai: what to check before you commit.
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch]">
              Land is permanent, but title disputes and planning restrictions can lock capital for years. Here are the foundational factors to verify.
            </p>
          </div>
        </Container>
      </Section>

      {/* Guide Content Sections */}
      <Section tone="paper" className="py-20">
        <Container>
          <div className="max-w-3xl mx-auto space-y-14">
            {/* Section 1: The Documentation Chain */}
            <Reveal>
              <div className="border border-line rounded-[var(--radius-lg)] p-6 sm:p-8 bg-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-panel flex items-center justify-center text-canopy">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-medium text-ink">
                    1. The Documentation & Title Chain
                  </h2>
                </div>
                <p className="font-sans text-sm sm:text-base text-muted leading-relaxed mb-4">
                  Never rely on a single document or verbal reassurance from a seller. In Maharashtra, title safety requires checking the unbroken chain of ownership for at least 30 years:
                </p>
                <ul className="space-y-2.5 font-sans text-sm text-ink/90 pl-2">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sprout shrink-0 mt-2" />
                    <span><strong>7/12 Extract (Saat Baara):</strong> Confirms owner names, survey/gat numbers, and mutation register (Ferfar) entry numbers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sprout shrink-0 mt-2" />
                    <span><strong>NA Sanction Order:</strong> Official conversion order from the Collector for non-agricultural use.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sprout shrink-0 mt-2" />
                    <span><strong>Search Report & Title Certificate:</strong> Prepared by an advocate certifying title is marketable and encumbrance-free.</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 2: Physical & Location Verifications */}
            <Reveal>
              <div className="border border-line rounded-[var(--radius-lg)] p-6 sm:p-8 bg-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-panel flex items-center justify-center text-canopy">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-medium text-ink">
                    2. Physical Ground & Access Verification
                  </h2>
                </div>
                <p className="font-sans text-sm sm:text-base text-muted leading-relaxed mb-4">
                  A plot can look perfect on paper but have physical ground constraints. On ground inspection is mandatory:
                </p>
                <ul className="space-y-2.5 font-sans text-sm text-ink/90 pl-2">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sprout shrink-0 mt-2" />
                    <span><strong>Demarcated Boundaries:</strong> Confirm government survey stones or physical boundary markers align with the layout map.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sprout shrink-0 mt-2" />
                    <span><strong>Access Road Width:</strong> Verify the approach road is dedicated and public, with minimum municipal width for building sanctions.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sprout shrink-0 mt-2" />
                    <span><strong>Topography & Drainage:</strong> Check natural water runoffs, HT power lines, and flood water levels during monsoon.</span>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 3: Pitfalls to Avoid */}
            <Reveal>
              <div className="border border-amber/30 rounded-[var(--radius-lg)] p-6 sm:p-8 bg-panel">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-amber">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-medium text-ink">
                    3. Common Pitfalls in Navi Mumbai Land Deals
                  </h2>
                </div>
                <ul className="space-y-3 font-sans text-sm text-muted leading-relaxed">
                  <li>
                    <strong className="text-ink">Paying token money before document inspection:</strong> Never transfer funds before reviewing basic ownership records.
                  </li>
                  <li>
                    <strong className="text-ink">Believing verbal zoning assurances:</strong> Zone categories (Residential, Green, Commercial) must be verified with the official development plan.
                  </li>
                  <li>
                    <strong className="text-ink">Unregistered power of attorney deals:</strong> Ensure transactions are executed by genuine titleholders or registered, legally valid PoA.
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 4: Matching Budget to Timeline */}
            <Reveal>
              <div className="p-6 sm:p-8 bg-sand rounded-[var(--radius-lg)]">
                <h2 className="font-display text-xl sm:text-2xl font-medium text-ink mb-3">
                  Matching your horizon to the right node
                </h2>
                <p className="font-sans text-sm sm:text-base text-ink/85 leading-relaxed mb-6">
                  If you plan to construct a residence in 1–2 years, established sectors in Ulwe, Kharghar, or New Panvel with live utilities are essential. If you are holding for a 7–10 year horizon, developing corridors like Taloja or Dronagiri offer different land dynamics.
                </p>
                <div className="flex items-center gap-2 text-xs font-mono text-muted">
                  <ShieldCheck className="w-4 h-4 text-canopy" />
                  <span>We never promise speculative return percentages. Land value reflects real infrastructure.</span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* CTA Box */}
      <Section tone="canopy" className="py-20 text-white">
        <Container>
          <Reveal>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-white mb-4">
                Need guidance on a specific parcel or sector?
              </h2>
              <p className="font-sans text-base text-white/80 leading-relaxed mb-8">
                Share the details or location you are evaluating. We will provide our honest perspective without any sales pressure.
              </p>
              <WhatsAppButton
                message={waMessages.general()}
                variant="primary"
                source="investment_guide_footer"
                label="Ask a question on WhatsApp"
                className="bg-sprout text-ink hover:bg-sprout/90 font-medium"
              />
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
