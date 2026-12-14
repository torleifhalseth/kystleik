import { Home } from '../../lib/view';
import {getContent} from '../../lib/content';
import {defaultDescriptions, pageMetadata} from '../../lib/seo';
import {siteUrl} from '../../lib/metadata';

export async function generateMetadata() {
  const data = await getContent();
  const site = data.find(doc => doc._type === 'siteSettings');
  return pageMetadata({title:'Kystleik – opplev kysten', description:defaultDescriptions.no, path:'/', lang:'no', image:site?.mainImage, languages:{nn:`${siteUrl}/`,en:`${siteUrl}/en`}});
}
export default function Page(){return <Home/>}
