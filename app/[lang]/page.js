import { Home } from '../../lib/view';
import { getContent } from '../../lib/content';
import {defaultDescriptions, pageMetadata} from '../../lib/seo';
import {siteUrl} from '../../lib/metadata';
import { redirect } from 'next/navigation';

export async function generateMetadata({params}) {
  const {lang} = await params;
  if (lang !== 'en') return {};
  const data = await getContent();
  const site = data.find(doc => doc._type === 'siteSettings');
  return pageMetadata({title:'Kystleik – coastal adventures', description:defaultDescriptions.en, path:'/en', lang:'en', image:site?.mainImage, languages:{nn:`${siteUrl}/`,en:`${siteUrl}/en`}});
}
export default async function Page({params}) {const {lang}=await params;if(lang==='no') redirect('/');return <Home lang="en"/>}
