import type { Metadata, Viewport } from 'next';
import './globals.css';
import ThemeRegistry from '@/theme/ThemeRegistry';

export const metadata: Metadata = {
  metadataBase: new URL('https://connect2suraj.com'),
  title: { default: 'Suraj Sah | F5 Engineer & Application Security Specialist', template: '%s | Suraj Sah' },
  description: 'Portfolio of Suraj Sah, a Dubai-based F5 Engineer specializing in WAF, LTM, DNS, application security, platform modernization and automation.',
  keywords: ['Suraj Sah', 'F5 Engineer Dubai', 'F5 WAF Engineer', 'Application Security Engineer', 'F5 BIG-IP', 'F5 LTM', 'F5 GTM', 'F5 ASM', 'Web Application Firewall', 'Dubai UAE'],
  authors: [{ name: 'Suraj Sah' }],
  creator: 'Suraj Sah',
  publisher: 'Suraj Sah',
  category: 'Technology',
  alternates: { canonical: '/' },
  openGraph: { title: 'Suraj Sah — F5 Engineer', description: 'Securing every flow. F5 engineering, application security and infrastructure modernization.', type: 'profile', url: '/', siteName: 'Suraj Sah Portfolio', locale: 'en_US', images: [{ url: '/suraj-sah.webp', width: 945, height: 1680, alt: 'Suraj Sah in an F5 application security workspace' }] },
  twitter: { card: 'summary_large_image', title: 'Suraj Sah — F5 Engineer', description: 'F5 engineering, application security and infrastructure modernization.', images: ['/suraj-sah.webp'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#07090d', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Person', '@id': 'https://connect2suraj.com/#person', name: 'Suraj Sah', jobTitle: 'F5 Engineer', url: 'https://connect2suraj.com', image: 'https://connect2suraj.com/suraj-sah.webp', email: 'mailto:surajsah_7@live.com', telephone: '+971525348754', sameAs: ['https://www.linkedin.com/in/connect2suraj/'], address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' }, alumniOf: { '@type': 'CollegeOrUniversity', name: 'Synergy Institute of Engineering and Technology' }, knowsAbout: ['F5 BIG-IP', 'Web Application Firewall', 'Application Security', 'Load Balancing', 'DNS', 'Python Automation'] }, { '@type': 'WebSite', '@id': 'https://connect2suraj.com/#website', url: 'https://connect2suraj.com', name: 'Suraj Sah Portfolio', inLanguage: 'en', author: { '@id': 'https://connect2suraj.com/#person' } }] };
  return <html lang="en"><body><ThemeRegistry>{children}</ThemeRegistry><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></body></html>;
}
