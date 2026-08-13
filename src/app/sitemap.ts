import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: 'https://connect2suraj.com', lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }]; }
