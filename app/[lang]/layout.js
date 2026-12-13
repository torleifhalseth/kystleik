import '../globals.css';
import { notFound } from 'next/navigation';
import { metadata } from '../../lib/metadata';
export { metadata };
export default async function Layout({children,params}) {const {lang}=await params;if(!['no','en'].includes(lang)) notFound();return <html lang={lang==='en'?'en':'nn'}><body>{children}</body></html>}
