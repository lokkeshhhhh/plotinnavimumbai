'use client';

import * as React from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Reveal } from '@/components/shared/Reveal';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';

export function FamilyTourInvite() {
  return (
    <Section tone="canopy" className="py-20 sm:py-32 text-white">
      <Container>
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              <Eyebrow className="text-sprout [&_span]:border-sprout">
                FAMILY PROPERTY TOUR
              </Eyebrow>
            </div>
            <h2 className="font-display text-[clamp(1.85rem,4vw,3rem)] font-medium text-white tracking-tight leading-[1.15] mb-6">
              Come see the land before anyone talks about paperwork.
            </h2>
            <div className="space-y-4 font-sans text-base sm:text-lg text-white/85 leading-relaxed mb-10 max-w-xl mx-auto">
              <p>
                Bring your family. We&apos;ll drive you through the plots that match what you told us, show you the access roads, the surroundings and what&apos;s being built nearby, and answer whatever comes up. There&apos;s no obligation to buy anything, and no charge for the visit.
              </p>
              <p className="text-sm sm:text-base text-white/70">
                Most people leave understanding their options better. Some decide it isn&apos;t the right time. Both are fine.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <WhatsAppButton
                message={waMessages.tour()}
                variant="primary"
                source="home_family_tour_invite"
                label="Arrange a Family Property Tour"
                className="h-12 px-8 text-base bg-sprout text-ink hover:bg-sprout/90 font-medium"
              />
              <Link
                href="/family-property-tour"
                className="font-sans text-sm text-white/80 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
              >
                Learn what happens during a tour
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
