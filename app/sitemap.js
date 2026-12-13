import {getContent, tourBase} from '../lib/content';
import {siteUrl} from '../lib/metadata';
export default async function sitemap() {
 const docs=await getContent();
 const entries=['/', '/en', '/no/kurs-og-aktiviteter', '/en/courses-and-tours'].map(path=>({url:`${siteUrl}${path}`}));
 for (const doc of docs) for (const [lang,field] of [['no','nb'],['en','en']]) {
  const slug=doc.slug?.[field]?.current;
  if(!slug || !['page','tour'].includes(doc._type)) continue;
  const path=doc._type==='tour'?`${tourBase(lang)}/${slug}`:`/${lang}/${slug}`;
  entries.push({url:`${siteUrl}${path}`, ...(doc._updatedAt?{lastModified:new Date(doc._updatedAt)}:{})});
 }
 return entries;
}
