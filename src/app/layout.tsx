import type { Metadata, Viewport } from 'next';
import './globals.css';
import ThemeRegistry from '@/theme/ThemeRegistry';

export const metadata: Metadata = {
  metadataBase: new URL('https://connect2suraj.com'),
  title: { default: 'Suraj Sah | F5 Engineer & Application Security Specialist', template: '%s | Suraj Sah' },
  description: 'Portfolio of Suraj Sah, a Dubai-based F5 Engineer specializing in WAF, LTM, DNS, application security, platform modernization and automation.',
  keywords: ['Suraj Sah', 'F5 Engineer', 'F5 WAF Engineer', 'Application Security', 'F5 LTM', 'F5 GTM', 'Dubai'],
  authors: [{ name: 'Suraj Sah' }],
  openGraph: { title: 'Suraj Sah — F5 Engineer', description: 'Securing every flow. F5 engineering, application security and infrastructure modernization.', type: 'website', locale: 'en_US', images: [{ url: '/suraj-sah.png', width: 945, height: 1680, alt: 'Suraj Sah in an F5 application security workspace' }] },
  twitter: { card: 'summary_large_image', title: 'Suraj Sah — F5 Engineer', description: 'F5 engineering, application security and infrastructure modernization.', images: ['/suraj-sah.png'] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#07090d', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { '@context': 'https://schema.org', '@type': 'Person', name: 'Suraj Sah', jobTitle: 'F5 Engineer', url: 'https://connect2suraj.com', sameAs: ['https://www.linkedin.com/in/connect2suraj/'], address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' }, knowsAbout: ['F5 BIG-IP', 'Web Application Firewall', 'Application Security', 'Load Balancing', 'DNS', 'Python Automation'] };
  return <html lang="en"><body><ThemeRegistry>{children}</ThemeRegistry><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></body></html>;
}
