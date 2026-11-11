export const siteUrl = new URL(process.env.SITE_URL || 'https://sixtusmotors.com');
export const companyName = 'SIXTUS MOTORS NIGERIA LIMITED';
export const companyLogo = '/images/company-logo.webp';

export const pageSeo = {
  '/': {
    title: 'Construction Materials & Haulage in Owerri',
    description: 'Official website of Sixtus Motors Nigeria Limited. Sharp sand, chippings, red mud, asphalt, haulage and equipment hire in Owerri, Imo State.',
  },
  '/services': {
    title: 'Sharp Sand, Chippings, Asphalt & Haulage in Owerri',
    description: 'Explore sharp sand, red mud, chippings, asphalt and other construction materials, plus haulage services from Sixtus Motors in Owerri.',
  },
  '/fleet': {
    title: 'Trucks & Heavy Equipment Hire in Owerri',
    description: 'Explore Sixtus Motors’ fleet of HOWO dump trucks, wheel loaders, excavators and other heavy equipment for construction and haulage in Owerri.',
  },
  '/about': {
    title: 'About Sixtus Motors Nigeria Limited',
    description: 'Learn about our Owerri-based construction materials, haulage and heavy equipment company, its leadership and the companies it has worked with.',
  },
  '/contact': {
    title: 'Contact Sixtus Motors in Owerri',
    description: 'Contact Sixtus Motors customer care by phone, WhatsApp or email for construction materials, haulage and equipment enquiries in Owerri, Imo State.',
  },
};

export function metadataFor(path) {
  const { title, description } = pageSeo[path];

  return {
    title: path === '/about' ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: companyName,
      locale: 'en_NG',
      url: path,
      title,
      description,
      images: [{ url: '/images/hero.jpg', alt: 'Construction haulage truck' }],
    },
  };
}

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': new URL('/#business', siteUrl).href,
  name: companyName,
  url: new URL('/', siteUrl).href,
  logo: new URL(companyLogo, siteUrl).href,
  description: pageSeo['/'].description,
  telephone: '+2349061463001',
  email: 'sixtusmotorsng@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot P3 Amakohia/Akwakuma Layout (near Living Word Academy)',
    addressLocality: 'Owerri',
    addressRegion: 'Imo State',
    addressCountry: 'NG',
  },
};
