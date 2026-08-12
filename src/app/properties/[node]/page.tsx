import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllNodes, getPropertiesByNode } from '@/lib/properties';
import { PropertyGrid } from '@/components/property/PropertyGrid';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';

type Props = {
  params: Promise<{ node: string }>;
};

export async function generateStaticParams() {
  const nodes = getAllNodes();
  return nodes.map((node) => ({
    node: node.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const nodes = getAllNodes();
  const node = nodes.find((n) => n.slug === resolvedParams.node);

  if (!node) {
    return { title: 'Not Found | PlotInNaviMumbai' };
  }

  return {
    title: `Plots in ${node.name}, Navi Mumbai | PlotInNaviMumbai`,
    description: `Independent guidance on ${node.name} land and plots. Verify documents, check prices, and request a family tour before you buy.`,
  };
}

export default async function NodeLandingPage({ params }: Props) {
  const resolvedParams = await params;
  const nodes = getAllNodes();
  const node = nodes.find((n) => n.slug === resolvedParams.node);

  if (!node) {
    notFound();
  }

  const properties = getPropertiesByNode(node.slug);

  return (
    <main>
      <Section tone="paper" className="pt-24 pb-12 sm:pt-32 sm:pb-16 border-b border-line">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Properties', href: '/properties' },
              { label: node.name },
            ]}
          />
          <div className="flex flex-col gap-4 max-w-3xl mt-4">
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-ink">
              Plots in {node.name}, Navi Mumbai
            </h1>
            {node.description && (
              <p className="text-lg text-muted leading-relaxed">
                {node.description}
              </p>
            )}
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-moss mt-2">
              {properties.length} PLOT{properties.length !== 1 ? 'S' : ''} FOUND
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="panel" className="py-12 sm:py-16 min-h-screen">
        <Container>
          <PropertyGrid properties={properties} />
        </Container>
      </Section>
    </main>
  );
}
