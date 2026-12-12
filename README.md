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

## Struttura del progetto (scaffolding)

```
Progetto-Settimana-10/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── FetchError.jsx   # alert rosso per errori di rete/API
│   │   │   └── FetchSpinner.jsx # spinner di caricamento
│   │   ├── CityResults.jsx    # lista delle città trovate da scegliere
│   │   ├── CityWeather.jsx    # pagina di dettaglio: legge lat/lon e scarica il meteo
│   │   ├── CurrentWeather.jsx # card con il meteo attuale e i dettagli
│   │   ├── CustomNavbar.jsx   # navbar con hamburger su mobile
│   │   ├── Footer.jsx         # crediti e fonte dati
│   │   ├── Home.jsx           # landing page con la ricerca
│   │   ├── Layout.jsx         # navbar + <Outlet /> + footer
│   │   ├── NotFound.jsx       # alert 404 per pagina inesistente
│   │   ├── SearchForm.jsx     # form di ricerca (fetch solo al submit)
│   │   └── WeatherIcon.jsx    # codice icona OpenWeatherMap → icona react-icons
│   ├── modules/
│   │   ├── format.js          # formattazione di orari e temperature
│   │   ├── useFetch.js        # custom hook per le fetch con AbortController
│   │   └── weatherApi.js      # URL e funzioni per OpenWeatherMap
│   ├── styles/
│   │   └── custom.css         # personalizzazione di Bootstrap
│   ├── App.jsx                # definizione delle rotte
│   └── main.jsx               # entry point: BrowserRouter + CSS
├── .env                       # API key (NON su git)
├── .env.example               # modello del file .env
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Scaffolding logico

Come sono collegati tra loro i pezzi dell'app (aggiornato a ogni step).

### Rotte

| Percorso             | Componente    | Descrizione                             |
| -------------------- | ------------- | --------------------------------------- |
| `/`                  | `Home`        | Landing page con la ricerca della città |
| `/meteo/:lat/:lon`   | `CityWeather` | Dettaglio meteo della città scelta      |
| `*`                  | `NotFound`    | Alert 404 per percorsi inesistenti      |

Tutte le rotte sono figlie di `Layout`, quindi navbar e footer sono sempre visibili.

### Albero dei componenti

```
main.jsx
└── <BrowserRouter>
    └── <App>                      (Routes)
        └── <Layout>               (rotta "/")
            ├── <CustomNavbar>
            ├── <Outlet>           → pagina della rotta corrente
            │   ├── <Home>         (index)
            │   │   ├── <SearchForm>
            │   │   ├── <FetchSpinner> / <FetchError> / <Alert> città non trovata
            │   │   └── <CityResults>
            │   ├── <CityWeather>  (meteo/:lat/:lon)
            │   │   ├── <Alert> coordinate non valide
            │   │   ├── <FetchSpinner> / <FetchError>
            │   │   └── <CurrentWeather>
            │   │       └── <WeatherIcon>
            │   └── <NotFound>     (*)
            └── <Footer>
```

### Flusso dei dati

1. L'utente scrive la città in `SearchForm` e invia il form.
2. `SearchForm` legge il valore con `FormData` e chiama `onSearch(city)`,
   la funzione ricevuta come prop da `Home`.
3. `Home` chiama `searchCities()` di `modules/weatherApi.js` (API Geocoding) e salva
   il risultato nel suo stato: `cities`, `lastQuery`, `isLoading`, `fetchError`.
4. In base allo stato `Home` mostra spinner, errore, alert "città non trovata"
   oppure `CityResults` con la lista (passata come prop `cities`).
5. Cliccando una città si va su `/meteo/:lat/:lon`. `CityWeather` legge le
   coordinate dall'URL con `useParams()`, quindi la pagina funziona anche se
   viene ricaricata o condivisa.
6. `CityWeather` controlla le coordinate con `isValidCoords()`. Se sono valide
   passa a `useFetch()` l'URL dell'API Current Weather: la fetch parte al
   caricamento della pagina e riparte se cambiano le coordinate.
7. La risposta arriva a `CurrentWeather` come prop `weather`, che la mostra
   usando `WeatherIcon` e le funzioni di `format.js`.

- `NotFound` legge il percorso con `useLocation()` e naviga con `useNavigate()`.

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

### Step 2 – Rotte, layout e pagina 404

- `App.jsx` definisce le rotte con `Routes`/`Route` di React Router:
  - `/` → `Home` (landing page, per ora provvisoria);
  - `*` → `NotFound` per qualsiasi percorso inesistente.
- `Layout` è la rotta "genitore": contiene navbar, `<Outlet />` (dove compare
  la pagina corrente) e footer. Usa flexbox (`min-vh-100`) così il footer resta
  sempre in fondo.
- `CustomNavbar`: navbar di react-bootstrap con icona meteo (react-icons) e
  menu che su mobile si chiude nell'hamburger (`expand='md'`).
- `Footer`: crediti e fonte dei dati.
- `NotFound`: **alert** rosso che mostra il percorso non trovato, con i bottoni
  "Torna alla home" e "Indietro". Su mobile i bottoni sono impilati a tutta
  larghezza, da `sm` in su sono affiancati.
- Aggiunte al README le sezioni "Struttura del progetto (scaffolding)" e
  "Scaffolding logico" (rotte, albero dei componenti, flusso dei dati), da
  aggiornare a ogni step.

### Step 3 – Ricerca della città

- `modules/weatherApi.js`: funzione `searchCities()` che chiama l'API gratuita
  **Geocoding** di OpenWeatherMap (`/geo/1.0/direct`, max 5 risultati). La API
  key si legge da `import.meta.env.VITE_OWM_API_KEY`.
- `SearchForm`: input dentro un **form**, la ricerca parte **solo al submit**.
  L'input non ha `onChange`: il valore si legge con `FormData` all'invio.
  Il campo è `required` e gli spazi vuoti vengono ignorati.
- `Home`: gestisce lo stato della ricerca e mostra spinner, errore o risultati.
- **Alert "città non trovata"**: se la città non esiste, l'API risponde con un
  array vuoto e compare un alert giallo con il testo cercato.
- `CityResults`: lista delle città trovate (nome in italiano se disponibile,
  regione e nazione). Serve perché lo stesso nome può indicare più città
  (es. Paris in Francia e negli USA).
- Nuova rotta `/meteo/:lat/:lon` con `CityWeather`, per ora una pagina provvisoria.
- `common/FetchSpinner` e `common/FetchError`: componenti riutilizzabili per
  caricamento ed errori, come nelle esercitazioni della settimana.

### Step 4 – Pagina di dettaglio con il meteo attuale

- `weatherApi.js`: aggiunto l'URL dell'API gratuita **Current Weather**
  (`/data/2.5/weather`) con `units=metric` (gradi Celsius) e `lang=it`
  (descrizioni in italiano), più la funzione `isValidCoords()`.
- `useFetch.js`: custom hook riutilizzabile (come `useFetchUsers` della W10D2)
  con `useEffect` e `AbortController`. Se riceve `null` non fa la fetch.
- `CityWeather`: legge `lat` e `lon` con `useParams()`. Se le coordinate non
  sono valide (es. `/meteo/abc/999`) mostra un **alert** senza chiamare l'API.
- `CurrentWeather`: card con città, icona, temperatura, descrizione, minima e
  massima, più una griglia di dettagli (percepita, umidità, vento in km/h,
  pressione, alba, tramonto) con icone react-icons. Su mobile la griglia ha 2
  colonne, da `md` in su 3.
- `WeatherIcon`: trasforma il codice icona di OpenWeatherMap (es. `01d`, `10n`)
  nella corrispondente icona `Wi...` di react-icons, distinguendo giorno e notte.
- `format.js`: orari mostrati nell'**ora locale della città** (usando il campo
  `timezone` dell'API) e temperature arrotondate.
