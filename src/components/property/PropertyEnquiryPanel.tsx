import Link from 'next/link';
import { Property } from '@/types';
import { formatINR } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
// Note: We'll replace this with the real WhatsAppButton in Phase 7
// For now, it just renders a button.
import { MessageSquare } from 'lucide-react';

interface PropertyEnquiryPanelProps {
  property: Property;
  className?: string;
}

export function PropertyEnquiryPanel({ property, className }: PropertyEnquiryPanelProps) {
  // Format price
  let priceString = 'Price on request';
  if (property.priceFrom) {
    if (property.priceTo && property.priceTo !== property.priceFrom) {
      priceString = `${formatINR(property.priceFrom)} – ${formatINR(property.priceTo)}`;
    } else {
      priceString = formatINR(property.priceFrom);
    }
  }

  return (
    <div className={`flex flex-col border border-line rounded-[8px] bg-white p-6 md:sticky md:top-24 ${className || ''}`}>
      <div className="mb-6 pb-6 border-b border-line">
        <h3 className="font-display text-2xl font-medium text-ink mb-2">
          {priceString}
        </h3>
        {property.priceNote && (
          <p className="text-sm text-muted">{property.priceNote}</p>
        )}
      </div>

      <div className="mb-8">
        <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-muted mb-3">
          Available Plot Sizes
        </h4>
        <ul className="space-y-2">
          {property.plotSizes.map((size, idx) => (
            <li key={idx} className="flex justify-between text-sm text-ink">
              <span>{size.label}</span>
              <span className="font-mono">{size.sqft} sq ft</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <Link 
          href={`https://wa.me/919876543210?text=Hi PlotInNaviMumbai, I'm interested in ${property.name}.`} 
          target="_blank" 
          rel="noopener noreferrer"
          className={buttonVariants({ variant: 'default', className: 'w-full bg-canopy hover:bg-moss text-white h-12' })}
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          Ask about this plot
        </Link>

        <Link 
          href="tel:+919876543210"
          className={buttonVariants({ variant: 'outline', className: 'w-full h-12' })}
        >
          Call us directly
        </Link>

        <div className="mt-2 text-center">
          <Link 
            href="/family-property-tour" 
            className="text-sm font-medium text-moss hover:text-ink underline underline-offset-4 decoration-moss/30 hover:decoration-ink/50 transition-colors"
          >
            Request a Family Property Tour
          </Link>
        </div>
      </div>
    </div>
  );
}
