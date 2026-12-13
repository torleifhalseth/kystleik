# Rettleiing for arbeid på Kystleik

## Prosjekt og språk

- Next.js App Router i `app/` og `lib/` er den aktive nettstaden. `web/` er gammal Gatsby-kode og `studio/` er eldre Sanity Studio; ikkje fjern eller migrer desse utan ei eiga oppgåve.
- Hardkoda norsk tekst skal vere på nynorsk. Sanity-feltet for norsk heiter framleis `nb` av omsyn til eksisterande innhald; ikkje endre datamodellen eller eksisterande nettadresser utan ein migreringsplan.
- Redaksjonelle endringar, priser, opningstider, bilde og Sanity-tekstar skal avklarast i eigne oppgåver. Ikkje finn på praktiske opplysningar.

## Innhald, cache og drift

- Publisert innhald kjem frå Sanity-prosjekt `qc3nk3mq`, dataset `production`, via `lib/content.js`. Utkast må ikkje visast på den offentlege sida.
- Hald Sanity-henting tagga med `sanity-content`. Webhooken i `app/api/revalidate/route.js` validerer Sanity-signatur før han revaliderer. Fem minutt er reserve dersom webhooken ikkje er konfigurert eller levering feilar. Aldri legg API-token eller webhook-nøklar i Git eller loggar.
- `NEXT_PUBLIC_SITE_URL` styrer kanonisk base for robots og sitemap. Bevar eksisterande norske og engelske URL-ar. Ved nytt domene: oppdater miljøvariabel og webhook-mål og verifiser sitemap, metadata og omdirigeringar.
- Publisert Vercel-prosjekt er ikkje automatisk kopla til GitHub. Verifiser faktisk mål, bygg og produksjonsstatus før utrulling.

## Kvalitet

- Bruk serverkomponentar som standard og unngå unødvendig klientkode. Sørg for rette `lang`-verdiar, semantiske overskrifter, tastaturnavigasjon, synleg fokus, god kontrast og responsiv utforming.
- Bruk Sanity-bilde med passande storleik og meiningsfulle alt-tekstar når biletet formidlar informasjon; dekorative bilde kan ha tom alt-tekst. Bevar motiv og utsnitt frå redaksjonen.
- Køyr `npm run lint` og `npm run build`. Test aktuelle norske og engelske ruter og mobilvising; test signert og usignert webhook ved endringar i revalideringa.

## Designsystem

- Følg `docs/designsystem.md`: bruk CSS Modules og tre tokennivå (referanse, semantikk og komponent). Ikkje legg til nye globale stilark.
- Bruk eksisterande komponentar der dei passar, og utvid systemet med tilgjengelege, gjenbrukbare byggesteinar når det er eit konkret behov.
- AI SDK UI er eit sett med hooks for AI-funksjonar, ikkje eit generelt designbibliotek. Legg ikkje til AI-avhengnader eller chat utan ei eiga oppgåve.
