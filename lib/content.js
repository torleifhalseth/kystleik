const endpoint = 'https://qc3nk3mq.api.sanity.io/v2025-02-19/data/query/production';
export async function getContent() {
  const query = '*[_type in ["page", "tour", "siteSettings", "companyInfo"] && !(_id in path("drafts.**"))]';
  const response = await fetch(`${endpoint}?query=${encodeURIComponent(query)}`, { next: { revalidate: 300 } });
  if (!response.ok) throw new Error('Kunne ikke hente innhold fra Sanity');
  return (await response.json()).result;
}
export function imageUrl(image, width = 1600) {
  const ref = image?.asset?._ref;
  const match = ref?.match(/^image-(.+)-(\d+x\d+)-(\w+)$/);
  return match ? `https://cdn.sanity.io/images/qc3nk3mq/production/${match[1]}-${match[2]}.${match[3]}?w=${width}&auto=format` : null;
}
export const locale = lang => lang === 'en' ? 'en' : 'nb';
export const tourBase = lang => lang === 'en' ? '/en/courses-and-tours' : '/no/kurs-og-aktiviteter';
