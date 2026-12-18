# Epify

App musicale realizzata come progetto della settimana 11: ricerca di brani, preferiti, pagine artista e album, player con coda.

I dati arrivano dall'API di Deezer, che fornisce anteprime audio di 30 secondi.

## Tecnologie

- React e TypeScript, con Vite
- Redux Toolkit e RTK Query
- React Router
- React Bootstrap
- Vitest e Testing Library

## Funzionalità

- Home con "Riprodotti di recente" e le sezioni Pop, Rock e Jazz
- Ricerca su `/search?q=`, con ordinamento per rilevanza, titolo o durata
- Preferiti con conteggio, durata totale, "Riproduci tutti" e "Svuota"
- Pagine Artista (`/artista/:nome`) e Album (`/album/:id`)
- Player con coda, riproduzione casuale, ripetizione, avanzamento e volume
- Tema chiaro e scuro
- Preferiti, recenti e tema salvati in localStorage
- Layout mobile first: la barra in alto diventa una sidebar da `lg`

## Avvio

```bash
npm install
npm run dev
```

## Comandi

| Comando | Cosa fa |
|---|---|
| `npm run dev` | avvia il server di sviluppo |
| `npm run build` | controlla i tipi e crea la versione finale |
| `npm run lint` | controlla il codice |
| `npm test` | esegue i test |
