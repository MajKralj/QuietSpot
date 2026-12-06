# QuietSpot

**Avtor:** Maj Kralj in Filip Kranjcan
**Predmet:** Računalniški produkti in storitve

## Opis

QuietSpot je mobilna aplikacija, ki uporabnikom pomaga najti mirne kavarne in druge prostore, primerne za učenje ali delo. Na interaktivnem zemljevidu so prikazane lokacije, ob izbiri pa aplikacija pokaže najpomembnejše podatke: kako glasen je prostor, koliko vtičnic je na voljo in druge koristne informacije.

Aplikacija je namenjena dijakom, študentom in vsem, ki iščejo tih kotiček za delo.

## Funkcionalnosti

- Interaktiven zemljevid z označbami tihih lokacij
- Prikaz informacij o izbrani lokaciji (ime, opis, raven hrupa)
- Podatki o številu vtičnic
- Navigacija med začetnim zaslonom in zaslonom s podrobnostmi
- Ponovno uporabna komponenta za prikaz lokacij

Podatki o lokacijah so za zdaj primeri, vpisani v kodo.

## Uporabljene tehnologije

- React Native
- Expo in Expo Router (navigacija)
- TypeScript
- react-native-maps (zemljevid)

## Struktura projekta

```
src/
├── app/                 # zasloni in navigacija
│   ├── _layout.tsx
│   ├── index.tsx
│   └── podrobnosti.tsx
├── components/          # ponovno uporabne komponente
│   └── zemljevid-lokacij.tsx
├── utils/               # pomožne funkcije
└── theme.ts             # barve in skupni slogi
```

## Zagon projekta

Potrebujete: [Node.js](https://nodejs.org) (LTS), [Git](https://git-scm.com) in aplikacijo **Expo Go** na telefonu.

1. Kloniraj repozitorij:
   `git clone https://github.com/MajKralj/QuietSpot.git`
2. Pojdi v mapo projekta:
   `cd QuietSpot`
3. Namesti odvisnosti:
   `npm install`
4. Zaženi projekt:
   `npx expo start`
5. Na telefonu odpri **Expo Go** in skeniraj QR-kodo iz terminala.

Telefon in računalnik morata biti v istem omrežju. Če povezava ne deluje, uporabi:
`npx expo start --tunnel`
