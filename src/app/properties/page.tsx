import { Metadata } from 'next';
import { getAllProperties, filterProperties } from '@/lib/properties';
import { PropertyGrid } from '@/components/property/PropertyGrid';
import { PropertyFilters } from '@/components/property/PropertyFilters';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';

export const metadata: Metadata = {
  title: 'Plots for Sale in Navi Mumbai | PlotInNaviMumbai',
  description: 'Independent advice on residential and commercial plots across Ulwe, Kharghar, Panvel, Taloja and Dronagiri. We check the documents before we recommend.',
};

const BUDGET_RANGES = [
  { min: 0, max: 5000000 },
  { min: 5000000, max: 10000000 },
  { min: 10000000, max: 20000000 },
  { min: 20000000, max: 999999999 },
];

const SIZE_RANGES = [
  { min: 0, max: 1000 },
  { min: 1000, max: 2000 },
  { min: 2000, max: 5000 },
  { min: 5000, max: 999999 },
];

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function PropertiesPage({ searchParams }: Props) {
  const params = await searchParams;
  const allProperties = getAllProperties();
  
  // Parse filters from searchParams
  let minPrice = undefined;
  let maxPrice = undefined;
  if (params.budget && typeof params.budget === 'string' && params.budget !== 'all') {
    const idx = parseInt(params.budget, 10);
    if (!isNaN(idx) && BUDGET_RANGES[idx]) {
      minPrice = BUDGET_RANGES[idx].min;
      maxPrice = BUDGET_RANGES[idx].max;
    }
  }

  let minSqft = undefined;
  let maxSqft = undefined;
  if (params.size && typeof params.size === 'string' && params.size !== 'all') {
    const idx = parseInt(params.size, 10);
    if (!isNaN(idx) && SIZE_RANGES[idx]) {
      minSqft = SIZE_RANGES[idx].min;
      maxSqft = SIZE_RANGES[idx].max;
    }
  }

  const filters = {
    node: typeof params.node === 'string' ? params.node : undefined,
    type: typeof params.type === 'string' ? params.type : undefined,
    minPrice,
    maxPrice,
    minSqft,
    maxSqft,
    verifiedOnly: params.verifiedOnly === 'true',
    query: typeof params.query === 'string' ? params.query : undefined,
  };

  const filteredProperties = filterProperties(allProperties, filters);

  return (
    <main>
      <Section tone="paper" className="pt-24 pb-12 sm:pt-32 sm:pb-16 border-b border-line">
        <Container>
          <div className="flex flex-col gap-4 max-w-3xl">
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-ink">
              Plots in Navi Mumbai
            </h1>
            <p className="text-lg text-muted">
              Explore our curated portfolio of residential and commercial plots. We independently verify the documentation status before listing any property.
            </p>
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-moss mt-2">
              {filteredProperties.length} PLOT{filteredProperties.length !== 1 ? 'S' : ''} ACROSS 5 NODES
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="panel" className="py-12 sm:py-16 min-h-screen">
        <Container>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative items-start">
            {/* Filters Sidebar */}
            <div className="w-full lg:w-[320px] shrink-0">
              <PropertyFilters />
            </div>

            {/* Grid */}
            <div className="flex-1 w-full min-w-0">
              <PropertyGrid properties={filteredProperties} />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
