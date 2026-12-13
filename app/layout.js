import './globals.css';
export const metadata = { metadataBase: new URL('https://www.kystleik.no'), title: {default:'Kystleik – opplev kysten', template:'%s | Kystleik'}, description:'Opplev kysten med Kystleik. SUP, coasteering og teambuilding i Øygarden og Bergen.' };
export default function RootLayout({children}) { return <html lang="no"><body>{children}</body></html>; }
