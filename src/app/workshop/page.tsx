import { CourseLandingPage } from '@/components/CourseLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { course } from '@/config/program';
import { buildPageMetadata, getWorkshopSchemas } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: '3D Printing Millionaire Workshop | 5-Hour Practical Course',
  description: course.hero.description,
  path: '/workshop',
  ogImage: '/images/founder-factory.jpg',
});

export default function WorkshopPage() {
  return (
    <>
      <JsonLd data={getWorkshopSchemas()} />
      <CourseLandingPage />
    </>
  );
}
