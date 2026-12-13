import { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog-posts';
import { AI_VERTICALS } from '@/data/ai-verticals';

const MONTH_MAP: Record<string, string> = {
  'ιανουαρίου': '01', 'ιανουαριου': '01', 'ιαν': '01', 'jan': '01', 'january': '01',
  'φεβρουαρίου': '02', 'φεβρουαριου': '02', 'φεβ': '02', 'feb': '02', 'february': '02',
  'μαρτίου': '03', 'μαρτιου': '03', 'μαρ': '03', 'mar': '03', 'march': '03',
  'απριλίου': '04', 'απριλιου': '04', 'απρ': '04', 'apr': '04', 'april': '04',
  'μαΐου': '05', 'μαιου': '05', 'μαι': '05', 'may': '05',
  'ιουνίου': '06', 'ιουνιου': '06', 'ιουν': '06', 'jun': '06', 'june': '06',
  'ιουλίου': '07', 'ιουλιου': '07', 'ιουλ': '07', 'jul': '07', 'july': '07',
  'αυγούστου': '08', 'αυγουστου': '08', 'αυγ': '08', 'aug': '08', 'august': '08',
  'σεπτεμβρίου': '09', 'σεπτεμβριου': '09', 'σεπ': '09', 'sep': '09', 'september': '09',
  'οκτωβρίου': '10', 'οκτωβριου': '10', 'οκτ': '10', 'oct': '10', 'october': '10',
  'νοεμβρίου': '11', 'νοεμβριου': '11', 'νοε': '11', 'nov': '11', 'november': '11',
  'δεκεμβρίου': '12', 'δεκεμβριου': '12', 'δεκ': '12', 'dec': '12', 'december': '12',
};

function parsePostDate(dateStr: string): Date {
  const m = dateStr.trim().match(/(\d{1,2})\s+([^\s,]+)\s+(\d{4})/);
  if (m) {
    const day = m[1].padStart(2, '0');
    const month = MONTH_MAP[m[2].toLowerCase()] || '10';
    const year = m[3];
    const parsed = new Date(`${year}-${month}-${day}T09:00:00.000Z`);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date('2026-10-01T09:00:00.000Z');
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.sgk.gr';

  // Fixed, genuine last-updated dates so Google respects lastmod instead of ignoring dynamic new Date()
  const coreLastMod = new Date('2026-12-13T12:00:00.000Z');
  const staticLastMod = new Date('2026-11-20T12:00:00.000Z');
  const caseStudyLastMod = new Date('2026-10-15T12:00:00.000Z');

  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: coreLastMod, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${baseUrl}/ai-agents`, lastModified: coreLastMod, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${baseUrl}/ai-agents-greece`, lastModified: coreLastMod, priority: 0.95, changeFrequency: 'weekly' },
    { url: `${baseUrl}/ai-agents-erp-softone`, lastModified: coreLastMod, priority: 0.95, changeFrequency: 'weekly' },
    { url: `${baseUrl}/voice-ai-telefonia`, lastModified: coreLastMod, priority: 0.95, changeFrequency: 'weekly' },
    { url: `${baseUrl}/ai-agents-ecommerce`, lastModified: coreLastMod, priority: 0.95, changeFrequency: 'weekly' },
    { url: `${baseUrl}/order-ai-agent`, lastModified: coreLastMod, priority: 0.95, changeFrequency: 'weekly' },
    { url: `${baseUrl}/kataskevi-istoselidas-ike`, lastModified: coreLastMod, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${baseUrl}/elegxos-ike-gemi`, lastModified: coreLastMod, priority: 0.95, changeFrequency: 'weekly' },
    { url: `${baseUrl}/kataskevi-istoselidon`, lastModified: staticLastMod, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${baseUrl}/web-development`, lastModified: staticLastMod, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${baseUrl}/portfolio`, lastModified: coreLastMod, priority: 0.85, changeFrequency: 'weekly' },
    { url: `${baseUrl}/services`, lastModified: staticLastMod, priority: 0.85, changeFrequency: 'monthly' },
    { url: `${baseUrl}/solutions`, lastModified: staticLastMod, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/about`, lastModified: coreLastMod, priority: 0.9, changeFrequency: 'monthly' },
    { url: `${baseUrl}/innovation`, lastModified: staticLastMod, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${baseUrl}/estimate`, lastModified: staticLastMod, priority: 0.85, changeFrequency: 'monthly' },
    { url: `${baseUrl}/blog`, lastModified: coreLastMod, priority: 0.9, changeFrequency: 'weekly' },
  ];

  const caseStudies: MetadataRoute.Sitemap = [
    'alkinoi', 'agios-stefanos-properties', 'diador', 'energy-solutions', 'evolis-ai',
    'farma-tsakalos', 'gikaccounting', 'harmony-apartments', 'high-travel',
    'kastanidis', 'km-fiber', 'lemon-tree-paros', 'live-tour-guide', 'lyroudis',
    'mendora-academy', 'rekrua', 'sigmalabs-ai', 'skinnera', 'super-app', 'think-localization',
    'top-travel-greece', 'vaia-charms', 'yolo8',
  ].map((slug) => ({
    url: `${baseUrl}/case-study/${slug}`,
    lastModified: slug === 'mendora-academy' || slug === 'km-fiber' ? coreLastMod : caseStudyLastMod,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const verticalUrls: MetadataRoute.Sitemap = AI_VERTICALS.map((v) => ({
    url: `${baseUrl}/ai-agents/${v.slug}`,
    lastModified: coreLastMod,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogUrls: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: parsePostDate(post.date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    ...corePages,
    ...verticalUrls,
    ...caseStudies,
    ...blogUrls,
  ];
}
