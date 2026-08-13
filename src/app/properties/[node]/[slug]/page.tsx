import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProperties, getPropertyBySlug } from '@/lib/properties';
import { nodes } from '@/content/nodes';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { PropertyGallery } from '@/components/property/PropertyGallery';
import { VerificationRecord } from '@/components/property/VerificationRecord';
import { WhyWeLikeThis } from '@/components/property/WhyWeLikeThis';
import { PropertyFit } from '@/components/property/PropertyFit';
import { NearbyLandmarks } from '@/components/property/NearbyLandmarks';
import { PropertyEnquiryPanel } from '@/components/property/PropertyEnquiryPanel';
import { StatusPill } from '@/components/shared/StatusPill';
import { JsonLd } from '@/components/seo/JsonLd';
import { realEstateListingSchema, breadcrumbListSchema } from '@/lib/jsonld';

type Props = {
  params: Promise<{ node: string; slug: string }>;
};

export async function generateStaticParams() {
  const properties = getAllProperties();
  return properties.map((p) => ({
    node: p.node,
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const property = getPropertyBySlug(resolvedParams.node, resolvedParams.slug);

  if (!property) {
    return { title: 'Not Found | PlotInNaviMumbai' };
  }

  return {
    title: property.seo.title,
    description: property.seo.description,
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const property = getPropertyBySlug(resolvedParams.node, resolvedParams.slug);

  if (!property) {
    notFound();
  }

  const node = nodes.find((n) => n.slug === property.node);
  const nodeName = node ? node.name : property.node;

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Properties', href: '/properties' },
    { label: nodeName, href: `/properties/${property.node}` },
    { label: property.name },
  ];

  return (
    <main className="bg-paper pb-20">
      <JsonLd
        data={[
          realEstateListingSchema(property),
          breadcrumbListSchema(breadcrumbs),
        ]}
      />

      <Container className="pt-24 sm:pt-32">
        <Breadcrumbs items={breadcrumbs} />

        {/* Gallery */}
        <div className="mt-6 mb-10">
          <PropertyGallery images={property.images} name={property.name} />
        </div>

        {/* Mobile Enquiry Panel (shows before content on small screens) */}
        <div className="block md:hidden mb-10">
          <PropertyEnquiryPanel property={property} />
        </div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-16">
          {/* Main Content (Left) */}
          <div className="flex-1 w-full max-w-[760px] flex flex-col gap-12">
            {/* Header Area */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-muted">
                  {nodeName} {property.location.sector ? `· ${property.location.sector}` : ''}
                </div>
                {property.availability === 'sold-out' && (
                  <StatusPill status="not-applicable" label="Sold Out" />
                )}
                {property.availability === 'few-remaining' && (
                  <StatusPill status="under-review" label="Few Remaining" />
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-medium text-ink mb-3">
                {property.name}
              </h1>
              <p className="text-lg text-muted">
                {property.tagline}
              </p>
            </div>

            {/* Overview */}
            <div className="space-y-4">
              {property.overview.map((paragraph, idx) => (
                <p key={idx} className="text-ink leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Highlights */}
            {property.highlights.length > 0 && (
              <div>
                <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted mb-4">
                  Highlights
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                  {property.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-canopy shrink-0 mt-2" />
                      <span className="text-ink">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Why We Like This */}
            <WhyWeLikeThis whyWeLikeThis={property.whyWeLikeThis} />

            {/* Verification Record */}
            <VerificationRecord verification={property.verification} />

            {/* Property Fit */}
            {property.fit && property.fit.length > 0 && (
              <div>
                <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted mb-4">
                  Who it suits
                </h2>
                <PropertyFit fit={property.fit} />
              </div>
            )}

            {/* Amenities & Infrastructure */}
            {property.amenities.length > 0 && (
              <div>
                <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted mb-4">
                  Site Infrastructure
                </h2>
                <ul className="flex flex-wrap gap-x-8 gap-y-3">
                  {property.amenities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-ink">
                      <span className="text-moss">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Nearby */}
            <NearbyLandmarks nearby={property.nearby} />

            {/* Connectivity */}
            {property.connectivity.length > 0 && (
              <div className="pt-8 border-t border-line">
                <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted mb-4">
                  Connectivity
                </h2>
                <ul className="space-y-3">
                  {property.connectivity.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-ink">
                      <span className="w-1 h-1 bg-muted shrink-0 mt-2.5 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Notes */}
            {property.notes && property.notes.length > 0 && (
              <div className="pt-8 border-t border-line">
                <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted mb-4">
                  Important Notes
                </h2>
                <ul className="space-y-4">
                  {property.notes.map((item, idx) => (
                    <li key={idx} className="text-sm text-muted bg-panel p-4 rounded-md">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar Enquiry (Desktop) */}
          <div className="hidden md:block w-full max-w-[340px] shrink-0">
            <PropertyEnquiryPanel property={property} />
          </div>
        </div>
      </Container>
    </main>
  );
}
