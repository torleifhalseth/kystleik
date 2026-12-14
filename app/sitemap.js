import {getContent, tourBase} from '../lib/content';
import {siteUrl} from '../lib/metadata';
import {documentPath, languageAlternates} from '../lib/seo';

export default async function sitemap() {
  const docs = await getContent();
  const entries = [
    {url:`${siteUrl}/`, alternates:{languages:{nn:`${siteUrl}/`,en:`${siteUrl}/en`}}},
    {url:`${siteUrl}/en`, alternates:{languages:{nn:`${siteUrl}/`,en:`${siteUrl}/en`}}},
    ...['no','en'].map(lang=>({url:`${siteUrl}${tourBase(lang)}`,alternates:{languages:{nn:`${siteUrl}${tourBase('no')}`,en:`${siteUrl}${tourBase('en')}`}}})),
  ];
  for (const doc of docs) for (const lang of ['no','en']) {
    const path = documentPath(doc, lang);
    if (!path) continue;
    const languages = languageAlternates(doc);
    entries.push({url:`${siteUrl}${path}`,...(doc._updatedAt ? {lastModified:new Date(doc._updatedAt)} : {}),...(languages ? {alternates:{languages}} : {})});
  }
  return entries;
}
