import type { Metadata } from 'next';
import { SUBPAGES } from '@/config/subpages';
import { SubpageTemplate } from '@/components/homepage/SubpageTemplate';

const page = SUBPAGES['programs/design-cad'];

export const metadata: Metadata = {
  title: `${page.eyebrow} | 3D Printing Millionaire`,
  description: page.subtitle,
};

export default function DesignCadPage() {
  return <SubpageTemplate page={page} />;
}
