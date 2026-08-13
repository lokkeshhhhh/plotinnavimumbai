import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { faqs } from '@/content/faqs';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | PlotInNaviMumbai',
  description:
    'Clear answers to questions about buying land in Navi Mumbai — 7/12 extracts, NA sanction, site visits, and NRI land regulations.',
};

export default function FAQPage() {
  const categories: Array<'Getting started' | 'Site visits' | 'Documentation' | 'NRI buyers'> = [
    'Getting started',
    'Site visits',
    'Documentation',
    'NRI buyers',
  ];

  // Prepare FAQPage JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'FAQ' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>FREQUENTLY ASKED QUESTIONS</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              Straight answers to common questions.
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch]">
              Everything you need to know about our advisory, land documentation, site visits, and NRI ownership rules.
            </p>
          </div>
        </Container>
      </Section>

      {/* FAQs Categorized */}
      <Section tone="paper" className="py-20">
        <Container>
          <div className="max-w-3xl mx-auto space-y-16">
            {categories.map((category) => {
              const categoryFaqs = faqs.filter((f) => f.category === category);
              return (
                <Reveal key={category}>
                  <div>
                    <div className="border-b border-line pb-3 mb-6">
                      <span className="font-mono text-xs font-semibold text-sprout uppercase tracking-widest block mb-1">
                        Category
                      </span>
                      <h2 className="font-display text-2xl font-medium text-ink">
                        {category}
                      </h2>
                    </div>
                    <FAQAccordion items={categoryFaqs} />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Still have questions CTA */}
      <Section tone="panel" className="py-16 border-t border-line">
        <Container>
          <Reveal>
            <div className="max-w-xl mx-auto text-center">
              <h2 className="font-display text-xl sm:text-2xl font-medium text-ink mb-3">
                Have a question not listed here?
              </h2>
              <p className="font-sans text-sm sm:text-base text-muted leading-relaxed mb-6">
                Feel free to ask us directly. We are happy to clarify revenue terminology, survey references, or sector specifics.
              </p>
              <WhatsAppButton
                message={waMessages.general()}
                variant="primary"
                source="faq_footer"
                label="Ask your question on WhatsApp"
              />
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
