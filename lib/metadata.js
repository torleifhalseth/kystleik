export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kystleik.vercel.app').replace(/\/$/, '');
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Kystleik – opplev kysten', template: '%s | Kystleik' },
  description: 'Opplev kysten med Kystleik. SUP, coasteering og teambuilding i Øygarden og Bergen.',
};
