import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'PIELY | Founder Co-Pilot',
  description:
    'PIELY streamlines AI onboarding, execution checklists, and community workflows for modern builders.',
};

export const viewport: Viewport = {
  themeColor: '#0f172a',
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en">
    <body>{children}</body>
  </html>
);

export default RootLayout;
