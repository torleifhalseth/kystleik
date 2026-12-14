import { ButtonLink } from '../components/ui/button';
import styles from '../styles/site.module.css';
import Link from 'next/link';
import Image from 'next/image';
import { getContent, imageUrl, locale, tourBase } from './content';
import {siteUrl} from './metadata';
import {jsonLd} from './seo';

export async function Shell({lang='no', children}) {
  const data=await getContent();
  const l=locale(lang), en=lang==='en';
  const pages=data.filter(x=>x._type==='page' && x.slug?.[l]?.current);
  const company=data.find(item=>item._id==='companyInfo');
  const business={'@context':'https://schema.org','@type':'LocalBusiness','@id':`${siteUrl}/#business`,name:company?.name||'Kystleik',url:siteUrl,telephone:'+4793293325',email:company?.email||'kystleik@gmail.com',address:{'@type':'PostalAddress',addressLocality:'Glesvær',addressRegion:'Vestland',addressCountry:'NO'},sameAs:['https://www.facebook.com/Kystleik','https://www.instagram.com/kystleik/']};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(business)}}/>
    <a href="#main" className={styles["skip-link"]}>{en?'Skip to content':'Gå til innhaldet'}</a>
    <header className={styles["header"]}>
      <Link href={en?'/en':'/'} className={styles["brand"]}><Image src="/logo.svg" alt={en?'Kystleik – home':'Kystleik – heim'} width={133} height={70} /></Link>
      <nav aria-label={en?'Main navigation':'Hovudmeny'}>
        <Link href={tourBase(lang)}>{en?'Activities':'Aktivitetar'}</Link>
        {pages.map(p=><Link key={p._id} href={`/${lang}/${p.slug[l].current}`}>{p.title?.[l]}</Link>)}
        <Link className={styles["language"]} href={en?'/':'/en'} lang={en?'nn':'en'} aria-label={en?'Byt til norsk':'Switch to English'}>{en?'NO':'EN'}</Link>
      </nav>
    </header>
    <main id="main">{children}</main>
    <footer className={styles.footer}><div className={styles["footer-inner"]}>
      <div><Image src="/logo.svg" alt="Kystleik" width={125} height={70}/><p>{en?'Play along the coast.':'Kom og leik med oss langs kysten.'}</p></div>
      <div><span className={styles["eyebrow"]}>KYSTLEIK · GLESVÆR</span><p><a href="mailto:kystleik@gmail.com">kystleik@gmail.com</a><br/><a href="tel:004793293325">+47 932 93 325</a></p></div>
      <div><span className={styles["eyebrow"]}>{en?'FOLLOW US':'FØLG OSS'}</span><p><a href="https://www.instagram.com/kystleik/">Instagram</a><br/><a href="https://www.facebook.com/Kystleik">Facebook</a></p></div>
    </div><div className={styles["footer-bottom"]}>© Kystleik <span>Glesvær, Øygarden</span></div></footer>
  </>;
}
export function Cards({tours,lang}) {
  const l=locale(lang);
  return <div className={styles["cards"]}>{tours.filter(t=>t.slug?.[l]?.current).map(t=><Link className={styles["card"]} key={t._id} href={`${tourBase(lang)}/${t.slug[l].current}`}>
    <div className={styles["card-image"]}>{imageUrl(t.mainImage,900)&&<Image src={imageUrl(t.mainImage,900)} alt="" width={900} height={675} sizes="(max-width: 520px) 100vw, (max-width: 1000px) 50vw, 25vw"/>}</div>
    <div className={styles["card-title"]}><h3>{t.title?.[l]||t.title?.nb}</h3></div><p>{t.description?.[l]}</p>
  </Link>)}</div>
}
export function RichText({blocks=[]}) {
  return <div className={styles["rich"]}>{blocks.map(b=>{if(b._type!=='block') return null; const content=b.children?.map(c=>{let v=c.text; for(const m of c.marks||[]){const def=b.markDefs?.find(d=>d._key===m); if(m==='strong') v=<strong key={m}>{v}</strong>; else if(m==='em') v=<em key={m}>{v}</em>; else if(def?.href) v=<a key={m} href={def.href}>{v}</a>;} return <span key={c._key}>{v}</span>}); const Tag=['h2','h3','h4','blockquote'].includes(b.style)?b.style:'p'; return b.listItem?<ul key={b._key}><li>{content}</li></ul>:<Tag key={b._key}>{content}</Tag>})}</div>
}
export async function Home({lang='no'}) {
  const data=await getContent(), site=data.find(x=>x._type==='siteSettings'), tours=data.filter(x=>x._type==='tour'), en=lang==='en';
  return <Shell lang={lang}>
    <section className={styles["hero"]} style={{'--kl-hero-image': `url('${imageUrl(site?.mainImage)}')`}}>
      <div className={styles["hero-content"]}><p className={styles["eyebrow"]}>GLESVÆR · ØYGARDEN · {en?'NORWAY':'NOREG'}</p><h1>{en?<>The coast is<br/><em>calling.</em></>:<>Havet er vår<br/><em>leikeplass.</em></>}</h1><p>{en?'Come explore, play and make memories with us along the coast.':'Bli med ut, kjenn på havet og skap nye minne langs kysten.'}</p><ButtonLink href={tourBase(lang)}>{en?'Explore our activities':'Utforsk aktivitetane'}</ButtonLink></div>
      <span className={styles["hero-side"]}>KYSTLEIK / 60° N</span>
    </section>
    <section className={styles["intro"] + " " + styles["wrap"]}><span className={styles["eyebrow"]}>{en?'A LITTLE CLOSER TO NATURE':'LITT NÆRMARE NATUREN'}</span><h2>{en?'Big experiences, right by the sea.':'Store opplevingar, heilt i havkanten.'}</h2><p>{en?'With the ocean as our neighbour, we have the world’s biggest and best playground. Join us for an experience on the beautiful coast of Øygarden.':'Med havet som næraste nabo har vi verdas største og beste leikeplass. Bli med oss på ei oppleving i den vakre kystnaturen i Øygarden.'}</p></section>
    <section className={styles["activities"] + " " + styles["wrap"]}><div className={styles["section-head"]}><div><span className={styles["eyebrow"]}>{en?'FIND YOUR ADVENTURE':'FINN DI OPPLEVING'}</span><h2>{en?'Out into the blue':'Ut i det blå'}</h2></div><Link href={tourBase(lang)}>{en?'All activities':'Alle aktivitetar'}</Link></div><Cards tours={tours} lang={lang}/></section>
    <section className={styles["callout"]}><div><span className={styles["eyebrow"]}>GLESVÆR, ØYGARDEN</span><h2>{en?'Ready to join us?':'Klar for å bli med?'}</h2><p>{en?'We would love to hear from you.':'Vi hjelper deg gjerne med å finne den rette opplevinga.'}</p><ButtonLink variant="dark" href={en?'/en/contact':'/no/kontakt'}>{en?'Get in touch':'Ta kontakt'}</ButtonLink></div></section>
  </Shell>
}
