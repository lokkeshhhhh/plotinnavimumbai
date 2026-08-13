import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { Prose } from '@/components/shared/Prose';
import { Reveal } from '@/components/shared/Reveal';
import { getAllInsights, getInsightBySlug } from '@/content/insights';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';
import { Calendar, Clock, User } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllInsights();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    return {
      title: 'Article Not Found | PlotInNaviMumbai',
    };
  }

  return {
    title: `${article.title} | PlotInNaviMumbai`,
    description: article.description,
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    datePublished: article.date,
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
              { label: 'Insights', href: '/insights' },
              { label: article.title },
            ]}
          />
          <div className="max-w-3xl mt-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs uppercase tracking-wider px-2.5 py-1 bg-panel text-muted rounded-[var(--radius-sm)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-medium text-ink tracking-tight leading-[1.15] mb-6">
              {article.title}
            </h1>

            <p className="font-sans text-lg text-ink/80 leading-relaxed max-w-[54ch] mb-8">
              {article.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-line/60 text-xs font-mono text-muted">
              <div className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-muted" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-muted" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-muted" />
                <span>{article.readingTime}</span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Article Content */}
      <Section tone="paper" className="py-16">
        <Container>
          <Reveal>
            <Prose>
              {article.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </Prose>
          </Reveal>
        </Container>
      </Section>

      {/* Bottom Discussion Box */}
      <Section tone="panel" className="py-16 border-t border-line">
        <Container>
          <Reveal>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-display text-2xl font-medium text-ink mb-3">
                Have questions about this article or a specific plot?
              </h2>
              <p className="font-sans text-sm sm:text-base text-muted leading-relaxed mb-6">
                Our advisors are available to discuss documentation, revenue extracts, and land questions without obligation.
              </p>
              <WhatsAppButton
                message={waMessages.general()}
                variant="primary"
                source={`insight_article_${article.slug}`}
                label="Discuss with our team on WhatsApp"
              />
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
