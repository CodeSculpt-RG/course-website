import type { Metadata } from 'next';
import { SUBPAGES } from '@/config/subpages';
import { SubpageTemplate } from '@/components/homepage/SubpageTemplate';

const page = SUBPAGES['programs/learning-journey'];

export const metadata: Metadata = {
  title: `${page.eyebrow} | 3D Printing Millionaire`,
  description: page.subtitle,
};

export default function LearningJourneyPage() {
  return <SubpageTemplate page={page} />;
}
