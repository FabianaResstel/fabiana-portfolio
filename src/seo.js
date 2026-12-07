// Builds the <head> tags and JSON-LD for each prerendered page, from the same JSON text the page uses.
import { SITE_URL, instagramHandles, instagramUrl, githubProfileUrl, profilePhoto } from './config.js'
import { LANGUAGES, htmlLang, languagePath } from './i18n/languages.js'
import en from './i18n/en.json'
import pt from './i18n/pt.json'

const texts = { en, pt }

const pageUrl = (language) => SITE_URL + languagePath[language]

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// "$1,100" -> 1100, "R$ 2.200" -> 2200
function priceNumber(price) {
  return Number(price.replace(/\D/g, ''))
}

export function structuredData(language) {
  const t = texts[language]
  const url = pageUrl(language)
  const personId = `${SITE_URL}/#person`
  const businessId = `${SITE_URL}/#business`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: t.header.name,
        jobTitle: t.seo.jobTitle,
        // Absolute URL of the About photo (left out while the placeholder is used)
        ...(profilePhoto && { image: SITE_URL + profilePhoto }),
        url,
        knowsLanguage: LANGUAGES.map((code) => htmlLang[code]),
        worksFor: { '@id': businessId },
        // Both Instagram profiles (this page's language first), then GitHub
        sameAs: [
          ...[language, ...LANGUAGES.filter((code) => code !== language)].map((code) =>
            instagramUrl(instagramHandles[code]),
          ),
          githubProfileUrl,
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': businessId,
        name: t.seo.business,
        description: t.seo.description,
        url,
        inLanguage: htmlLang[language],
        founder: { '@id': personId },
        areaServed: t.seo.areaServed,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.services.title,
          // Packages plus the add-on extras shown in the note under the cards
          itemListElement: [...t.services.packages, ...t.seo.extras].map((pkg) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: pkg.name,
              description: pkg.description,
            },
            priceSpecification: {
              '@type': 'PriceSpecification',
              price: priceNumber(pkg.price),
              minPrice: priceNumber(pkg.price),
              priceCurrency: t.seo.currency,
            },
          })),
        },
      },
    ],
  }
}

export function renderHead(language) {
  const { seo } = texts[language]
  const url = pageUrl(language)
  // Link-preview image in this page's language (made by "npm run og")
  const image = `${SITE_URL}/${language === 'en' ? 'og-image.jpg' : `og-image-${language}.jpg`}`
  const other = LANGUAGES.find((code) => code !== language)

  // Keep "<" out of the JSON so it can't close the <script> tag early
  const jsonLd = JSON.stringify(structuredData(language)).replace(/</g, '\\u003c')

  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map(
      (code) => `<link rel="alternate" hreflang="${htmlLang[code]}" href="${pageUrl(code)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl('en')}" />`,
    `<meta name="theme-color" content="#FBF6EF" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(texts[language].header.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${seo.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${texts[other].seo.ogLocale}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')
}
