import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://selmanyasinaktas.vercel.app/',
      lastModified: new Date(),
    },
    {
      url: 'https://selmanyasinaktas.vercel.app/about',
      lastModified: new Date(),
    },
    {
      url: 'https://selmanyasinaktas.vercel.app/projects',
      lastModified: new Date(),
    },
    {
      url: 'https://selmanyasinaktas.vercel.app/articles',
      lastModified: new Date(),
    },
    {
      url: 'https://selmanyasinaktas.vercel.app/contact',
      lastModified: new Date(),
    },
  ]
}
