import { profile } from '../content/profile.ts'

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

/** Placeholders stay out of the metadata, so search engines never see them. */
export function headTags(): string {
  const { name, siteUrl, meta, links } = profile
  const title = name ? `${name} | ${meta.title}` : meta.title
  const url = siteUrl.replace(/\/$/, '')

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    // Link previews need a full address. Until siteUrl is set this one is relative.
    `<meta property="og:image" content="${escapeHtml(url)}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Every production plan starts as a data problem." />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]

  if (url) {
    tags.push(
      `<link rel="canonical" href="${escapeHtml(url)}/" />`,
      `<meta property="og:url" content="${escapeHtml(url)}/" />`,
    )
  }

  if (name) {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name,
      ...(url && { url: `${url}/` }),
      sameAs: [links.linkedin.href, links.github.href].filter(Boolean),
    }
    const json = JSON.stringify(person).replaceAll('<', '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }

  return tags.join('\n    ')
}

export function missingDetails(): string[] {
  const { name, siteUrl, links } = profile
  return Object.entries({
    name,
    siteUrl,
    ...Object.fromEntries(Object.entries(links).map(([key, link]) => [`links.${key}`, link.href])),
  })
    .filter(([, value]) => !value)
    .map(([key]) => key)
}
