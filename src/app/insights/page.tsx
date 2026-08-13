import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Reveal } from '@/components/shared/Reveal';
import { getAllInsights } from '@/content/insights';
import { ArrowRight, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Insights & Land Guides | PlotInNaviMumbai',
  description:
    'Practical, plain-language guides on title verification, 7/12 extracts, zoning rules, and infrastructure in Navi Mumbai.',
};

export default function InsightsPage() {
  const articles = getAllInsights();

  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <Section tone="paper" className="pt-8 pb-14 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Insights' },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="mb-4">
              <Eyebrow>EDUCATIONAL ARTICLES</Eyebrow>
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-ink tracking-tight leading-[1.1] mb-6">
              Insights & Land Guides
            </h1>
            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch]">
              Practical explanations of land documentation, revenue terms, and corridor development in Navi Mumbai.
            </p>
          </div>
        </Container>
      </Section>

      {/* Articles Grid */}
      <Section tone="paper" className="py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.08}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="group block h-full bg-white rounded-[var(--radius-lg)] border border-line p-6 sm:p-7 hover:border-canopy transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[0.6875rem] uppercase tracking-wider px-2 py-0.5 bg-panel text-muted rounded-[var(--radius-sm)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h2 className="font-display text-xl font-medium text-ink mb-3 group-hover:text-canopy transition-colors">
                      {article.title}
                    </h2>

                    <p className="font-sans text-sm text-muted leading-relaxed mb-6">
                      {article.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-line/60 flex items-center justify-between text-xs text-muted font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-muted" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-canopy font-medium font-sans">
                      <span>Read guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
