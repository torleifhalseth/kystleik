import {imageUrl, locale, tourBase} from './content';
import {siteUrl} from './metadata';

export const defaultDescriptions = {
  no: 'Opplev kysten med Kystleik. SUP, coasteering og teambuilding i Øygarden og Bergen.',
  en: 'Discover SUP, coasteering and team activities on the coast near Bergen with Kystleik.',
};

export function documentPath(doc, lang) {
  const slug = doc.slug?.[locale(lang)]?.current;
  if (!slug || !['page', 'tour'].includes(doc._type)) return null;
  return `${doc._type === 'tour' ? tourBase(lang) : `/${lang}`}/${encodeURIComponent(slug)}`;
}

export function descriptionFor(doc, lang) {
  const field = locale(lang);
  const description = doc.description?.[field];
  if (typeof description === 'string' && description.trim()) return description.trim();
  const blocks = doc.body?.[field];
  if (!Array.isArray(blocks)) return defaultDescriptions[lang];
  const text = blocks.filter(block => block._type === 'block')
    .flatMap(block => block.children || [])
    .map(child => child.text || '').join(' ').replace(/\s+/g, ' ').trim();
  if (!text) return defaultDescriptions[lang];
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

export function languageAlternates(doc) {
  const no = documentPath(doc, 'no'), en = documentPath(doc, 'en');
  // Avoid advertising incomplete or misleading translations to search engines.
  if (!no || !en || !doc.title?.nb || !doc.title?.en || !doc.body?.nb?.length || !doc.body?.en?.length) return undefined;
  return {nn: `${siteUrl}${no}`, en: `${siteUrl}${en}`};
}

export function pageMetadata({title, description, path, lang, image, languages}) {
  const url = `${siteUrl}${path}`;
  const imageSrc = imageUrl(image, 1200);
  const images = imageSrc ? [{url:imageSrc, alt:image?.alt?.[locale(lang)] || title}] : undefined;
  return {
    title, description,
    alternates:{canonical:url, ...(languages ? {languages} : {})},
    openGraph:{type:'website', siteName:'Kystleik', title, description, url, locale:lang==='en'?'en_GB':'nn_NO', ...(images ? {images} : {})},
    twitter:{card:images?'summary_large_image':'summary', title, description, ...(images ? {images:[imageSrc]} : {})},
  };
}

export function jsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
