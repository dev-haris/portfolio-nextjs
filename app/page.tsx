import type { Metadata } from 'next';

import { PersonSchema } from '@/components/Schema';
import Hero from '@/components/Template/Hero';
import SelectedWork from '@/components/Template/SelectedWork';
import Testimonials from '@/components/Template/Testimonials';
import PageWrapper from '@/components/Template/PageWrapper';

export const metadata: Metadata = {
  description:
    'Engineering Team Lead & Full-Stack Software Engineer specializing in TypeScript, React.js, Node.js, AWS, and Firebase. Currently leading front-end at iHorizons for Ooredoo Qatar.',
};

export default function HomePage() {
  return (
    <PageWrapper mainClassName="page-main--home">
      <PersonSchema />
      <Hero />
      <SelectedWork />
      <Testimonials />
    </PageWrapper>
  );
}
