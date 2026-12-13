const endpoint = 'https://qc3nk3mq.api.sanity.io/v2025-02-19/data/query/production';
export const CONTENT_TAG = 'sanity-content';
export async function getContent() {
  const query = '*[_type in ["page", "tour", "siteSettings", "companyInfo"] && !(_id in path("drafts.**"))]';
  const response = await fetch(`${endpoint}?query=${encodeURIComponent(query)}`, { next: { revalidate: 300, tags: [CONTENT_TAG] } });
  if (!response.ok) throw new Error('Kunne ikkje hente innhald frå Sanity');
  const result = await response.json();
  if (result.error) throw new Error('Sanity-spørringa feila');
  return result.result;
}
export function imageUrl(image, width = 1600) {
  const ref = image?.asset?._ref;
  const match = ref?.match(/^image-(.+)-(\d+x\d+)-(\w+)$/);
  return match ? `https://cdn.sanity.io/images/qc3nk3mq/production/${match[1]}-${match[2]}.${match[3]}?w=${width}&auto=format` : null;
}
export const locale = lang => lang === 'en' ? 'en' : 'nb';
export const tourBase = lang => lang === 'en' ? '/en/courses-and-tours' : '/no/kurs-og-aktiviteter';
