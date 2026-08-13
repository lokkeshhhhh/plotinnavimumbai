import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { TourRequestForm } from '@/components/forms/TourRequestForm';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';
import { ShieldCheck, Users, MapPin, Clock, Check, X } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Family Property Tour — Visit Before You Decide | PlotInNaviMumbai',
  description:
    'Arrange a free, unhurried property visit across Ulwe, Kharghar, Panvel, Taloja or Dronagiri with your family. Zero obligation, zero cost.',
};

export default function FamilyPropertyTourPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Family Property Tour' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>FAMILY PROPERTY TOUR</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              Come see the land before anyone talks about paperwork.
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch] mb-6">
              Bring your family. We&apos;ll drive you through the plots that match what you told us, show you the access roads, the surroundings and what&apos;s being built nearby, and answer whatever comes up.
            </p>

            {/* Non-negotiable trust guarantee */}
            <div className="inline-flex items-center gap-3 p-4 bg-panel rounded-[var(--radius)] border border-line">
              <ShieldCheck className="w-5 h-5 text-canopy shrink-0" />
              <span className="font-sans text-sm font-medium text-ink">
                There is no obligation to buy anything, and no charge for the visit.
              </span>
            </div>
          </div>
        </Container>
      </Section>

      {/* What it is vs What it is not */}
      <Section tone="panel" className="py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="p-6 sm:p-8 bg-white rounded-[var(--radius-lg)] border border-line">
                <h2 className="font-display text-xl font-medium text-ink mb-4 flex items-center gap-2">
                  <Check className="w-5 h-5 text-sprout" />
                  What the tour is
                </h2>
                <ul className="space-y-3 font-sans text-sm text-muted leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-canopy shrink-0 mt-2" />
                    <span>A dedicated half-day site walk for you and your family.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-canopy shrink-0 mt-2" />
                    <span>Inspection of real plot boundaries, survey stones, and road widths.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-canopy shrink-0 mt-2" />
                    <span>Plain review of surrounding infrastructure, topography, and amenities.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-canopy shrink-0 mt-2" />
                    <span>An unhurried space to ask every critical question.</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-8 bg-white rounded-[var(--radius-lg)] border border-line">
                <h2 className="font-display text-xl font-medium text-ink mb-4 flex items-center gap-2">
                  <X className="w-5 h-5 text-amber" />
                  What the tour is NOT
                </h2>
                <ul className="space-y-3 font-sans text-sm text-muted leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0 mt-2" />
                    <span>Not a sales pitch or high-pressure booking meeting.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0 mt-2" />
                    <span>No token advances or commitment demands on site.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0 mt-2" />
                    <span>No crowded tour buses or group presentations.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0 mt-2" />
                    <span>No rushed schedules — we move at your pace.</span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Practical Details */}
      <Section tone="paper" className="py-20">
        <Container>
          <Reveal>
            <div className="max-w-4xl mx-auto mb-16">
              <div className="mb-3">
                <Eyebrow>PRACTICAL DETAILS</Eyebrow>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-8">
                How to prepare for the visit
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-5 bg-panel rounded-[var(--radius)] border border-line">
                  <Clock className="w-5 h-5 text-canopy mb-3" />
                  <h3 className="font-display text-base font-medium text-ink mb-1">Duration</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Typically 2 to 3 hours, visiting 2 or 3 shortlisted parcels in a specific node.
                  </p>
                </div>

                <div className="p-5 bg-panel rounded-[var(--radius)] border border-line">
                  <Users className="w-5 h-5 text-canopy mb-3" />
                  <h3 className="font-display text-base font-medium text-ink mb-1">Who Should Come</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Bring your spouse, parents, co-investors, or your own architect / surveyor.
                  </p>
                </div>

                <div className="p-5 bg-panel rounded-[var(--radius)] border border-line">
                  <MapPin className="w-5 h-5 text-canopy mb-3" />
                  <h3 className="font-display text-base font-medium text-ink mb-1">Meeting Point</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    We meet at a prominent landmark in the node or can arrange local transit.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Tour Booking Form */}
          <div className="max-w-2xl mx-auto">
            <Reveal>
              <div className="text-center mb-8">
                <h3 className="font-display text-2xl font-medium text-ink mb-2">
                  Request a Family Property Tour
                </h3>
                <p className="font-sans text-sm text-muted">
                  Choose your preferred area and timings. We will confirm with you directly.
                </p>
              </div>
              <TourRequestForm />

              <div className="mt-8 text-center">
                <p className="font-sans text-xs text-muted mb-3">Prefer direct messaging?</p>
                <WhatsAppButton
                  message={waMessages.tour()}
                  variant="outline"
                  source="family_tour_page_alt"
                  label="Message us directly on WhatsApp to coordinate"
                  className="w-full sm:w-auto"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </main>
  );
}
