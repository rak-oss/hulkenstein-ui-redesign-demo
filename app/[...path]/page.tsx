import { notFound } from 'next/navigation';
import { Page } from '@/components/Pages';

const roots = new Set([
  'courses',
  'learn',
  'library',
  'exams',
  'mistakes',
  'progress',
  'notifications',
  'search',
  'profile',
]);

export default function Routed({ params }: { params: { path: string[] } }) {
  if (!params.path[0] || !roots.has(params.path[0])) notFound();
  return <Page path={params.path} />;
}
