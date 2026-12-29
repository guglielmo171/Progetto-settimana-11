# Spoticode

Applicazione web ispirata a Spotify realizzata con **React**, **Redux Toolkit** e **RTK Query** per il progetto settimanale della settimana 11 (Epicode).

## Funzionalità implementate

- **Home**: sezioni musicali per genere (_Pop_, _Rock_, _Hip Hop_) caricate tramite RTK Query e riga _Ascoltati di recente_.
- **Ricerca**: barra di ricerca nella sidebar e nella barra mobile con navigazione su `/search?q=...`, griglia dei risultati e ordinamento (rilevanza, titolo A-Z, durata).
- **Pagina Artista**: dettaglio artista e lista dei brani più popolari su `/artista/:nome`.
- **Pagina Album**: dettaglio album su `/album/:id` con copertina, artista, anno, durata, «Riproduci album» e lista brani con preferiti.
- **Preferiti**: aggiunta e rimozione dei brani tramite icona cuore sulle card (`likedSlice`), badge nella sidebar e nella barra mobile, e pagina `/preferiti` con conteggio, durata totale, «Riproduci tutti» e «Svuota».
- **Persistenza**: preferiti e brani ascoltati di recente salvati in `localStorage` tramite `preloadedState` e `store.subscribe`.
- **Player audio**: player fisso in basso con `<audio>` nativo e coda di riproduzione (`playerSlice`), controlli play/pausa, precedente/successivo, shuffle, ripeti, slider di avanzamento e volume.
- **UI & Responsive**: sidebar fissa su desktop, barra superiore compatta e menu Offcanvas sotto i 936 px, card con hover e pulsante play/pausa dinamico, tema chiaro/scuro con `darkModeSlice` e applicazione immediata in `index.html` (`data-bs-theme`).

## Stack tecnologico

- **React** + **TypeScript** + **Vite**
- **Redux Toolkit** & **RTK Query**
- **React Router**
- **React Bootstrap** & **Bootstrap 5**
- **React Icons**
- **Oxlint**

## Rotte principali

| Rotta            | Pagina          | Stato  |
| ---------------- | --------------- | ------ |
| `/`              | `Home`          | Attiva |
| `/search?q=...`  | `SearchResults` | Attiva |
| `/preferiti`     | `Favorites`     | Attiva |
| `/artista/:nome` | `Artist`        | Attiva |
| `/album/:id`     | `Album`         | Attiva |
| `*`              | `NotFound`      | Attiva |

## Struttura del progetto

```text
src/
├── components/
│   ├── Card.tsx
│   ├── FakeNavbar.tsx
│   ├── Layout.tsx
│   ├── Player.tsx
│   ├── RowCard.tsx
│   ├── Sidebar.tsx
│   └── SongSection.tsx
├── pages/
│   ├── Album.tsx
│   ├── Artist.tsx
│   ├── Favorites.tsx
│   ├── Home.tsx
│   ├── NotFound.tsx
│   ├── SearchNotFound.tsx
│   └── SearchResults.tsx
├── redux/
│   ├── darkModeSlice.ts
│   ├── likedSlice.ts
│   ├── playerSlice.ts
│   ├── recentSlice.ts
│   ├── songapi.ts
│   └── store.ts
├── types/
│   └── deezer.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Avvio in locale

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Controllo dei tipi
npm run typecheck

# Build di produzione con controllo dei tipi
npm run build

# Controllo lint
npm run lint
```

## API

I dati dei brani, degli artisti e le anteprime audio (`preview`) provengono dal proxy Deezer:

```text
https://striveschool-api.herokuapp.com/api/deezer/
```
