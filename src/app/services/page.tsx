import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { services, legalDisclaimer } from '@/content/services';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | PlotInNaviMumbai',
  description:
    'Independent land advisory services across Navi Mumbai — plot search, title document coordination, family site tours, and NRI advisory.',
};

export default function ServicesPage() {
  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>HOW WE WORK WITH YOU</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              Advisory built around your needs, not a sales catalogue.
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch]">
              We offer end-to-end guidance from initial requirement mapping to documentation coordination and site appraisal across Navi Mumbai.
            </p>
          </div>
        </Container>
      </Section>

      {/* Mandatory Legal Disclaimer Banner */}
      <Section tone="panel" className="py-6 border-b border-line">
        <Container>
          <div className="flex items-start gap-4 p-5 bg-white rounded-[var(--radius)] border border-line">
            <AlertCircle className="w-5 h-5 text-canopy shrink-0 mt-0.5" />
            <div className="font-sans text-sm text-ink/85 leading-relaxed">
              <span className="font-medium text-ink">Important Legal Notice: </span>
              {legalDisclaimer}
            </div>
          </div>
        </Container>
      </Section>

      {/* Services List */}
      <Section tone="paper" className="py-20">
        <Container>
          <div className="space-y-16">
            {services.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <div className="border border-line rounded-[var(--radius-lg)] bg-white p-6 sm:p-10 shadow-xs">
                  <div className="max-w-2xl mb-8">
                    <span className="font-mono text-xs font-semibold text-sprout uppercase tracking-widest block mb-2">
                      Advisory Service 0{idx + 1}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-3">
                      {service.title}
                    </h2>
                    <p className="font-sans text-base text-ink/80 leading-relaxed">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="mb-8 p-4 bg-panel rounded-[var(--radius)] border border-line/60">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted block mb-1">
                      Who this is for:
                    </span>
                    <p className="font-sans text-sm sm:text-[0.9375rem] text-ink/90">
                      {service.whoItsFor}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-line">
                    <div>
                      <h3 className="font-display text-base font-medium text-ink flex items-center gap-2 mb-4">
                        <CheckCircle className="w-4 h-4 text-sprout" />
                        What happens during this service
                      </h3>
                      <ul className="space-y-3">
                        {service.whatHappens.map((point, pIdx) => (
                          <li key={pIdx} className="font-sans text-sm text-muted leading-relaxed flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-canopy shrink-0 mt-2" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display text-base font-medium text-ink flex items-center gap-2 mb-4">
                        <XCircle className="w-4 h-4 text-amber" />
                        What is not included
                      </h3>
                      <ul className="space-y-3">
                        {service.whatIsNotIncluded.map((point, pIdx) => (
                          <li key={pIdx} className="font-sans text-sm text-muted leading-relaxed flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0 mt-2" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section tone="canopy" className="py-20 text-white">
        <Container>
          <Reveal>
            <div className="max-w-2xl mx-auto text-center">
              <Eyebrow className="text-sprout [&_span]:border-sprout">GET IN TOUCH</Eyebrow>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-white mt-2 mb-4">
                Want to discuss your specific land requirement?
              </h2>
              <p className="font-sans text-base text-white/80 leading-relaxed mb-8 max-w-md mx-auto">
                No pressure, no hard sell. Let&apos;s start with a simple conversation.
              </p>
              <WhatsAppButton
                message={waMessages.consultation()}
                variant="primary"
                source="services_footer"
                label="Discuss your requirement on WhatsApp"
                className="bg-sprout text-ink hover:bg-sprout/90 font-medium"
              />
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
