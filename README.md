# Kystleik

Nettsida til Kystleik, bygd med Next.js App Router og Sanity. Det eksisterande Sanity-prosjektet er `qc3nk3mq`, med datasettet `production`. Norsk innhald nyttar Sanity-feltet `nb`, men dei hardkoda tekstane er på nynorsk. Engelske sider nyttar `en`.

## Kom i gang

Krev Node.js 20.9 eller nyare. Installer og start frå rota:

```sh
npm ci
npm run dev
```

Opne `http://localhost:3000`. `npm run build` lagar produksjonsbygget, `npm start` startar det, og `npm run lint` kontrollerer den nye Next.js-koden. `web/` er den tidlegare Gatsby-sida, og `studio/` er det eldre Sanity Studio-oppsettet. Desse er tekne vare på for referanse og er ikkje del av Next.js-bygget.

## Innhald og adresser

Sider og aktivitetar blir henta frå publisert innhald i Sanity. Forsida er `/`, og den engelske er `/en`. Eksisterande adresser under `/no/kurs-og-aktiviteter/` og `/en/courses-and-tours/` er tekne vare på. Hovudbiletet på forsida blir styrt av innstillingane i Sanity. Innhaldsendringar og stadfesting av praktiske opplysningar blir følgde opp i [innhaldsoppgåva](https://github.com/torleifhalseth/kystleik/issues/78).

`NEXT_PUBLIC_SITE_URL` kan setjast til den kanoniske adressa (utan avsluttande skråstrek); standarden er `https://kystleik.vercel.app`. Verdien blir brukt av metadata, robots.txt og sitemap.xml. Oppdater verdien når hovuddomenet blir flytta.

## Cache og oppdatering frå Sanity

Publisert Sanity-innhald blir mellomlagra med Next.js Data Cache på Vercel, merka `sanity-content`, og blir kvalifisert for fornying etter fem minutt ved førespurnader. Den første førespurnaden etter dette kan få den førre versjonen medan innhaldet blir oppdatert. Dette gjeld òg sitemap. Henting skjer frå Sanity sitt API, ikkje CDN-et, for å unngå gamalt innhald ved revalidering.

For rask oppdatering etter publisering kan ein administrator setje opp ein signert Sanity-webhook:

1. Lag ein tilfeldig hemmeleg nøkkel og legg han inn som `SANITY_REVALIDATE_SECRET` for Vercel-prosjektet. Hald nøkkelen utanfor Git og samtalar.
2. Opprett ein GROQ-webhook i Sanity-prosjektet, dataset `production`, til `https://kystleik.vercel.app/api/revalidate` (bruk rett produksjonsdomene når det er sett opp). Vel oppretting, oppdatering og sletting, avgrensa til publiserte dokument av typane `page`, `tour`, `siteSettings` og `companyInfo`, og slå på signering med den same nøkkelen.
3. Deploy etter at miljøvariabelen er lagra. Test levering i Sanity og kontroller at endringar blir synlege på nettsida. Endepunktet kontrollerer `sanity-webhook-signature` med `@sanity/webhook` og avviser ugyldige førespurnader. Uten webhook fungerer femminutts oppfrisking som reserve.

Webhook-oppsett krev løyve til å administrere webhooks i Sanity. Ikkje bruk API-tokenet som webhook-nøkkel.

## Utrulling

Vercel-prosjektet heiter `kystleik`. Per no er det oppretta frå kjeldefiler og ikkje kopla til GitHub; endringar på GitHub blir derfor ikkje automatisk rulla ut. Den nye koden ligg på greina `nextjs-app-router`, og er ikkje fletta inn i `master`.

## Designsystem

Designsystemet nyttar CSS Modules og tre nivå med token (referanse, semantikk og komponent). Sjå [rettleiinga for designsystemet](docs/designsystem.md) for arkitektur og bruk.
