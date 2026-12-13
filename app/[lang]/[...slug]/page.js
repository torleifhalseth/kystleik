import { ButtonLink } from '../../../components/ui/button';
import styles from '../../../styles/site.module.css';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getContent, imageUrl, locale, tourBase } from '../../../lib/content';
import { Shell, Cards, RichText } from '../../../lib/view';

export async function generateMetadata({params}) {
  const {lang,slug}=await params, en=lang==='en', l=locale(lang), base=tourBase(lang).split('/').at(-1);
  if(slug.length===1 && slug[0]===base) return {title:en?'Activities':'Aktivitetar'};
  const data=await getContent();
  const doc=data.find(x=>x._type===(slug.length===2&&slug[0]===base?'tour':slug.length===1?'page':'')&&x.slug?.[l]?.current===slug.at(-1));
  return doc?{title:doc.title?.[l]||doc.title?.nb,description:doc.description?.[l]}:{};
}
export default async function Page({params}) {
  const {lang,slug}=await params;
  if(!['no','en'].includes(lang)) notFound();
  const l=locale(lang), en=lang==='en', base=tourBase(lang).split('/').at(-1), data=await getContent();
  const tours=data.filter(x=>x._type==='tour');
  if(slug.length===1&&slug[0]===base) return <Shell lang={lang}><section className={styles["page-heading"] + " " + styles["wrap"]}><span className={styles["eyebrow"]}>KYSTLEIK · ØYGARDEN</span><h1>{en?'Activities':'Aktivitetar'}</h1><p>{en?'Find your next coastal adventure.':'Finn di neste oppleving langs kysten.'}</p></section><section className={styles["wrap"] + " " + styles["listing"]}><Cards tours={tours} lang={lang}/></section></Shell>;
  const doc=data.find(x=>x._type===(slug.length===2&&slug[0]===base?'tour':slug.length===1?'page':'')&&x.slug?.[l]?.current===slug.at(-1));
  if(!doc) notFound();
  const title=doc.title?.[l]||doc.title?.nb, image=imageUrl(doc.mainImage), subject=encodeURIComponent(`${en?'Enquiry':'Førespurnad'}: ${title}`);
  return <Shell lang={lang}><article>
    <div className={styles["page-heading"] + " " + styles["wrap"]}><span className={styles["eyebrow"]}>KYSTLEIK · {en?'THE COAST':'KYSTEN'}</span><h1>{title}</h1>{doc.description?.[l]&&<p>{doc.description[l]}</p>}{doc._type==='tour'&&<ButtonLink href={`mailto:kystleik@gmail.com?subject=${subject}`}>{en?'Enquire about this activity':'Spør om denne aktiviteten'}</ButtonLink>}</div>
    {image&&<div className={styles["article-image"] + " " + styles["wrap"]}><Image src={image} alt={doc.mainImage?.alt?.[l]||''} width={1600} height={900} sizes="(max-width: 760px) 100vw, 1320px"/></div>}
    <div className={styles["article-body"] + " " + styles["wrap"]}><RichText blocks={doc.body?.[l]||[]}/><aside><span className={styles["eyebrow"]}>{en?'COME ALONG':'BLI MED OSS'}</span><h2>{en?'Questions?':'Lurer du på noko?'}</h2><p>{en?'Get in touch and we will help you.':'Ta kontakt, så hjelper vi deg gjerne.'}</p><a href={`mailto:kystleik@gmail.com?subject=${subject}`}>kystleik@gmail.com</a></aside></div>
  </article></Shell>;
}
