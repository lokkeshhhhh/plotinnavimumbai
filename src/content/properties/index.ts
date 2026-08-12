import { propertySchema } from '@/lib/schemas';
import { Property } from '@/types';

import { sampleUlwe } from './sample-ulwe';
import { sampleKharghar } from './sample-kharghar';
import { sampleTaloja } from './sample-taloja';

const rawProperties: Property[] = [
  sampleUlwe,
  sampleKharghar,
  sampleTaloja
];

// Validate at module load to catch errors early.
// In production, malformed data will break the build.
rawProperties.forEach((p) => {
  const result = propertySchema.safeParse(p);
  if (!result.success) {
    console.error(`Validation failed for property: ${p.slug}`);
    console.error(result.error.issues);
    throw new Error(`Invalid property data: ${p.slug}`);
  }
});

export const properties = rawProperties;
