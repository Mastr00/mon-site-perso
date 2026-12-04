import Head from 'next/head';
import { fr } from '../locales/fr';
import { en } from '../locales/en';
import type { Locale } from '../types';
import { useRouter } from 'next/router';

const SITE_URL = 'https://mmsa.app';
const DEFAULT_KEYWORDS = [
  'Mehdi Mamdouh',
  'Polytech Nice Sophia',
  'électronique',
  'systèmes embarqués',
  'ESP32',
  'Arduino',
  'C++',
  'Python',
  'OpenCV',
  'FabLab UniCA',
  'IoT',
];

type SEOProps = {
  locale?: Locale;
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  keywords?: string[];
  type?: 'website' | 'profile' | 'article';
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
};

function toAbsoluteUrl(value: string): string {
  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  return `${SITE_URL}${value.startsWith('/') ? value : `/${value}`}`;
}

function uniqueKeywords(keywords: string[]): string[] {
  return Array.from(new Set(keywords.map((keyword) => keyword.trim()).filter(Boolean)));
}

export default function SEO({
  locale = 'fr',
  title,
  description,
  image,
  url,
  keywords = [],
  type = 'website',
  structuredData = [],
}: SEOProps) {
  const router = useRouter();
  const copy = locale === 'fr' ? fr : en;
  const languageTag = locale === 'fr' ? 'fr-FR' : 'en-GB';
  title ??= copy.seo.home.title;
  description ??= copy.seo.home.description;
  const canonicalUrl = url || `${SITE_URL}${router.asPath.split('?')[0]}`;
  const fullTitle = title.includes('Mehdi') ? title : `${title} - Mehdi Mamdouh`;
  const ogImage =
    image ||
    `/api/og?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(description.slice(0, 120))}`;
  const absoluteImage = toAbsoluteUrl(ogImage);
  const pageKeywords = uniqueKeywords([...DEFAULT_KEYWORDS, ...keywords]);
  const extraStructuredData = Array.isArray(structuredData) ? structuredData : [structuredData];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#mehdi-mamdouh`,
        name: 'Mehdi Mamdouh',
        givenName: 'Mehdi',
        familyName: 'Mamdouh',
        url: SITE_URL,
        image: `${SITE_URL}/images/profile.jpeg`,
        jobTitle: copy.cv.subtitle,
        description: copy.seo.home.description,
        email: 'mailto:mehdimamdouh20@gmail.com',
        homeLocation: {
          '@type': 'Place',
          name: 'Nice, France',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Nice',
            addressRegion: "Provence-Alpes-Côte d'Azur",
            postalCode: '06000',
            addressCountry: 'FR',
          },
        },
        affiliation: {
          '@type': 'EducationalOrganization',
          name: 'Polytech Nice Sophia',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Sophia Antipolis',
            addressCountry: 'FR',
          },
        },
        knowsAbout: [
          'Électronique',
          'IoT',
          'Systèmes embarqués',
          'Cybersécurité',
          'ESP32',
          'Arduino',
          'C/C++',
          'Python',
          'OpenCV',
          'Next.js',
          'React',
          'FabLab',
          'Fabrication numérique',
        ],
        sameAs: ['https://github.com/Mastr00', 'https://www.linkedin.com/in/mehdi-mamdouh/'],
        mainEntityOfPage: SITE_URL,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Mehdi Mamdouh',
        alternateName: ['MMSA', 'mmsa.app', 'Portfolio Mehdi Mamdouh'],
        url: SITE_URL,
        inLanguage: ['fr-FR', 'en-GB'],
        description: copy.seo.home.description,
        publisher: {
          '@id': `${SITE_URL}/#mehdi-mamdouh`,
        },
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl,
        url: canonicalUrl,
        name: fullTitle,
        description,
        inLanguage: languageTag,
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        about: {
          '@id': `${SITE_URL}/#mehdi-mamdouh`,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: absoluteImage,
        },
      },
      ...extraStructuredData.filter(Boolean),
    ],
  };

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={pageKeywords.join(', ')} />
      <meta name="author" content="Mehdi Mamdouh" />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow, max-image-preview:large" />
      <meta name="bingbot" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={canonicalUrl} />

      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="shortcut icon" type="image/png" href="/favicon.png" />
      <link rel="apple-touch-icon" href="/favicon.png" />

      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:site_name" content="Mehdi Mamdouh - MMSA.app" />
      <meta property="og:locale" content={languageTag.replace('-', '_')} />

      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={absoluteImage} />
      <meta property="twitter:image:alt" content={fullTitle} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
    </Head>
  );
}
