# Designsystemet til Kystleik

Dette er eit lite, kodebasert designsystem som tek utgangspunkt i den eksisterande nettsida. Bruk det som ein felles byggestein, og utvid først når nye behov er reelle. Det følgjer tanken i atomic design: enkle byggesteinar blir sette saman til større mønster, sidemalar og sider. Atomar, molekyl, organismar, malar og sider er ein modell for samansetjing; talet på tokennivå er uavhengig av desse.

## Tre nivå med designtoken

Tokena ligg i `styles/tokens.module.css`, på `theme`-klassen som ligg på `body`. Verdiar blir arva til komponentane og er tilgjengelege for både server- og klientkomponentar.

1. **Referanse / primitive (`--kl-ref-*`)**: rå fargar, skrifter og avstandar. Til dømes `--kl-ref-color-ocean-800`.
2. **Semantikk (`--kl-sys-*`)**: kva verdien tyder i grensesnittet, til dømes `--kl-sys-color-text` og `--kl-sys-color-surface`.
3. **Komponent (`--kl-button-*`, `--kl-card-*`, `--kl-hero-*`, osv.)**: val for ein bestemt komponent, til dømes `--kl-button-background`. Desse viser i hovudsak til semantiske token og kan overstyrast lokalt ved behov.

Legg nye verdiar i referansenivået, gje dei ei rolle i det semantiske nivået, og lag komponenttoken der ein komponent treng eigne val. Unngå å bruke rå fargar direkte i nye komponentar. Token er CSS custom properties, ikkje klassenamn, og kan seinare koplast til fleire tema. Det finst førebels berre eitt tema; ikkje lov støtte for mørk modus før fargar og kontrast er testa.

Logofargane er henta frå den eksisterande SVG-logoen: marineblå `#0A1F44` og lys blå `#CCE5FF`. Dei finst som merkevaretoken og gir retning for fargar på flater, tekst og handlingar. Behald desse som utgangspunkt, særleg fordi dei allereie blir brukte på merch. Undersøk kontrast og samanheng med eksisterande materiell før større endringar.

## Komponentar og mønster

- `components/ui/button.js` og `button.module.css`: gjenbrukbar lenkje som ser ut som ein knapp. `variant="dark"` vel mørk variant. Bruk ein vanleg `<button>` for handlingar som ikkje navigerer, og lag ein tilgjengeleg komponent for det når behovet finst.
- `Cards`, `RichText`, `Shell` og `Home` i `lib/view.js` er dei eksisterande mønstera. Visuelle reglar for desse og sidene ligg i `styles/site.module.css`. Etter kvart som mønster veks, flytt dei til eigne komponentmapper med eigne CSS Modules.
- CSS Modules er standarden for nye komponentar og sidemalar. Unngå globale selektorar og namn som er avhengige av andre komponentar. Bilete frå Sanity blir tilpassa via bilde-URL og `next/image`.
- Ta vare på semantisk HTML, tastaturfokus, gode kontrastar, redusert rørsle og mobilvising. Bruk verktøy og manuell kontroll når nye komponentar kjem til; token i seg sjølve garanterer ikkje tilgjenge.

## Eksterne komponentar og AI

Ved behov kan vedlikehaldne shadcn-komponentar takast inn og tilpassast dei semantiske tokena. Dei har eigne føresetnader og skal ikkje leggjast inn utan eit konkret behov. [AI SDK UI](https://ai-sdk.dev/docs/ai-sdk-ui/overview) tilbyr hooks for AI-chat, fullføring og strukturert data, ikkje generelle knappar eller kort. Det er ikkje installert noko AI-grensesnitt i nettsida. Ved ein seinare AI-funksjon må gjeldande SDK-versjon, teneste, personvern og UI-komponentar vurderast då.

Køyr `npm run lint` og `npm run build`, og kontroller norske og engelske sider på mobil og desktop etter endringar i designsystemet.
