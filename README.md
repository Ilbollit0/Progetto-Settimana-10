# App Meteo – Progetto Settimana 10 (EPICODE FS0326)

Applicazione React per controllare il meteo delle città di tutto il mondo,
basata sulle API gratuite di [OpenWeatherMap](https://openweathermap.org/api).

## Consegna

- L'utente seleziona una città e riceve le informazioni sul tempo.
- Una volta selezionata la città, viene reindirizzato a una pagina di dettaglio
  con meteo attuale, temperatura, prossimi giorni ecc.
- Interfaccia libera.

### Requisiti scelti per il progetto

- Single Page Application con più rotte (React Router), compresa una landing page.
- Approccio **mobile first**, poi responsive su tablet e desktop.
- Ricerca della città dentro un **form**, fetch solo al **submit** (niente `onChange`).
- **Alert** per città non trovata e per pagina inesistente (404).
- Icone con **react-icons**.
- Grafico della temperatura con **Recharts**, dentro un componente dedicato.
- **Bootstrap personalizzato** con CSS normale (override delle variabili `--bs-*`).

## Tecnologie

| Pacchetto       | Uso                                  |
| --------------- | ------------------------------------ |
| React 19 + Vite | Base dell'app                        |
| react-router    | Rotte (landing, dettaglio, 404)      |
| bootstrap / react-bootstrap | Layout e componenti UI   |
| react-icons     | Icone                                |
| recharts        | Grafico della temperatura            |

## Avvio del progetto

```bash
npm install
cp .env.example .env   # poi inserisci la tua API key di OpenWeatherMap
npm run dev
```

La chiave va nel file `.env` come `VITE_OWM_API_KEY`. Il file `.env` è in
`.gitignore`, quindi la chiave non viene caricata su GitHub.

## Diario di sviluppo

### Step 1 – Setup del progetto

- Creato il progetto con Vite (template React).
- Installate le dipendenze: `bootstrap`, `react-bootstrap`, `react-router`,
  `react-icons`, `recharts`.
- Rimosso il codice demo del template (counter, loghi, CSS di esempio).
- In `main.jsx` importato `bootstrap.min.css` e subito dopo `src/styles/custom.css`,
  il file in cui personalizzeremo Bootstrap con CSS normale.
- `BrowserRouter` avvolge l'app in `main.jsx`.
- Creati `.env` (ignorato da git) e `.env.example` per la API key.
- `index.html`: lingua `it` e titolo "App Meteo".
