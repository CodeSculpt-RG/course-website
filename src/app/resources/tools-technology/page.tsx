import type { Metadata } from 'next';
import { SUBPAGES } from '@/config/subpages';
import { SubpageTemplate } from '@/components/homepage/SubpageTemplate';

const page = SUBPAGES['resources/tools-technology'];

export const metadata: Metadata = {
  title: `${page.eyebrow} | 3D Printing Millionaire`,
  description: page.subtitle,
};

export default function ToolsTechnologyPage() {
  return <SubpageTemplate page={page} />;
}
