import { Home } from '../../lib/view';
import { redirect } from 'next/navigation';
export const metadata = {title: 'Kystleik – coastal adventures', description: 'Discover SUP, coasteering and team activities on the coast near Bergen.'};
export default async function Page({params}) {const {lang}=await params;if(lang==='no') redirect('/');return <Home lang="en"/>}
