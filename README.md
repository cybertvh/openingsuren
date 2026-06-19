# Winkel Openingsuren

Persoonlijke PWA om in één oogopslag te zien welke winkels nu open zijn en hoelang nog.

## Lokaal draaien

Vereist [Node.js](https://nodejs.org) (versie 18 of hoger).

```bash
npm install
npm run dev
```

Open daarna de URL die in de terminal verschijnt (standaard `http://localhost:5173`).

## Build voor productie

```bash
npm run build
```

Dit genereert een `dist/` map met de volledige statische app, inclusief PWA-bestanden (service worker en manifest).

Lokaal de productie-build testen:

```bash
npm run preview
```

## Deployen naar Vercel

1. Maak een GitHub-repository en push deze projectmap.
2. Ga naar [vercel.com](https://vercel.com), klik op **New Project** en selecteer de repository.
3. Vercel herkent automatisch dat het een Vite-project is. Standaardinstellingen volstaan:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Klik op **Deploy**.

Na deployment krijg je een URL (bv. `jouw-app.vercel.app`). Open die op je smartphone en kies **"Toevoegen aan startscherm"** (Android/Chrome) of **"Zet op beginscherm"** (iOS/Safari) om de app te installeren als PWA.

## Projectstructuur

```
src/
  lib/
    time.js         Datum/tijd-hulpfuncties
    status.js        Berekent open/dicht-status per winkel
    storage.js        localStorage lezen/schrijven
    sampleData.js      Voorbeeldwinkels bij eerste gebruik
  components/
    Overview.jsx       Hoofdscherm met lijst van winkels
    ShopRow.jsx          Eén rij in de lijst (status + resterende tijd)
    ShopForm.jsx        Formulier om winkel toe te voegen/bewerken/verwijderen
    DayHoursEditor.jsx   Openingsuren per weekdag instellen
    ExceptionsEditor.jsx  Uitzonderingen (feestdagen, speciale uren) instellen
  App.jsx              Verbindt state, opslag en schermen
  main.jsx             Entry point
```

## Data

Alle gegevens worden lokaal opgeslagen in `localStorage` van je browser — er is geen server of database. Dit betekent ook dat de gegevens **niet automatisch synchroniseren** tussen verschillende apparaten of browsers; elk apparaat heeft zijn eigen lijst.

Bij eerste gebruik wordt de app gevuld met enkele voorbeeldwinkels zodat je meteen kan zien hoe het werkt. Zodra je zelf een winkel toevoegt, bewerkt of verwijdert, wordt dat opgeslagen en blijven je eigen gegevens behouden.
