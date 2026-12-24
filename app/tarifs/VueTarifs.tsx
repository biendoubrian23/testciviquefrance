'use client';

import { useEffect } from 'react';
import { suivre } from '@/lib/mesure';

/** La page des tarifs a été vue. */
export default function VueTarifs() {
  useEffect(() => suivre('pricing_page_viewed'), []);
  return null;
}
