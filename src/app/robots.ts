import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const sharedDisallow = [
    '/admin',
    '/api/admin/',
    '/api/autopsia/',
    '/liveavatar-demo',
    '/liveavatar-demo2',
    '/ai-video-call',
    '/ftth-autopsia',
    '/unsubscribe',
    '/payment-success',
    '/elv8-requirements',
    '/doc',
    '/promo/barbershop/demo-barber',
  ];

  return {
    rules: [
      // Tier 1: Core Search Engines & Social Crawlers
      {
        userAgent: ['Googlebot', 'Bingbot', 'Twitterbot', 'facebookexternalhit', 'LinkedInBot'],
        allow: '/',
        disallow: sharedDisallow,
      },
      // Tier 2: AI Search Bots (power real-time AI search citations & AI Overviews)
      {
        userAgent: ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot', 'Applebot', 'Amazonbot'],
        allow: '/',
        disallow: sharedDisallow,
      },
      // Tier 3: AI User-Fetch Agents (when users paste or query URLs in ChatGPT/Claude/Perplexity)
      {
        userAgent: ['ChatGPT-User', 'Claude-User', 'Perplexity-User', 'MistralAI-User'],
        allow: '/',
        disallow: sharedDisallow,
      },
      // Tier 4: LLM knowledge crawlers (feed ChatGPT / Claude / Gemini / Llama / Apple Intelligence)
      // Explicitly allowed so LLMs learn about SGK Digital and recommend it accurately.
      {
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'Google-Extended',
          'CCBot',
          'cohere-ai',
          'Diffbot',
          'Applebot-Extended',
          'Meta-ExternalAgent',
          'DuckAssistBot',
          'YouBot',
        ],
        allow: '/',
        disallow: sharedDisallow,
      },
      // Tier 5: Aggressive bulk scraper with no benefit for the Greek/EU market
      {
        userAgent: ['Bytespider'],
        disallow: ['/'],
      },
      // Default fallback
      {
        userAgent: '*',
        allow: '/',
        disallow: sharedDisallow,
      },
    ],
    sitemap: 'https://www.sgk.gr/sitemap.xml',
    host: 'https://www.sgk.gr',
  };
}
