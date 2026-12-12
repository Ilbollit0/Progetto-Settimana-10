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
│   │   ├── DailyForecast.jsx  # previsioni dei prossimi giorni
│   │   ├── FavoriteButton.jsx # stellina aggiungi/togli dai preferiti
│   │   ├── Favorites.jsx      # pagina /preferiti
│   │   ├── FavoritesList.jsx  # elenco delle città preferite
│   │   ├── Footer.jsx         # crediti e fonte dati
│   │   ├── Home.jsx           # landing page con la ricerca
│   │   ├── Layout.jsx         # navbar + <Outlet /> + footer
│   │   ├── NotFound.jsx       # alert 404 per pagina inesistente
│   │   ├── SearchForm.jsx     # form di ricerca (fetch solo al submit)
│   │   ├── TemperatureChart.jsx # grafico Recharts delle prossime 24 ore
│   │   └── WeatherIcon.jsx    # codice icona OpenWeatherMap → icona react-icons
│   ├── modules/
│   │   ├── FavoritesContext.js # contesto React dei preferiti
│   │   ├── favoritesStorage.js # lettura/scrittura dei preferiti nel localStorage
│   │   ├── forecast.js        # previsioni per giorno e dati per il grafico
│   │   ├── format.js          # formattazione di orari, giorni e temperature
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
| `/preferiti`         | `Favorites`   | Elenco delle città preferite            |
| `*`                  | `NotFound`    | Alert 404 per percorsi inesistenti      |

Tutte le rotte sono figlie di `Layout`, quindi navbar e footer sono sempre visibili.

### Albero dei componenti

```
main.jsx
└── <BrowserRouter>
    └── <App>                      (Routes)
        └── <Layout>               (rotta "/", stato dei preferiti + FavoritesContext)
            ├── <CustomNavbar>     (link Preferiti con contatore)
            ├── <Outlet>           → pagina della rotta corrente
            │   ├── <Home>         (index)
            │   │   ├── <SearchForm>
            │   │   ├── <FetchSpinner> / <FetchError> / <Alert> città non trovata
            │   │   ├── <CityResults>
            │   │   └── <FavoritesList> "Le tue città" (se ci sono preferiti)
            │   ├── <CityWeather>  (meteo/:lat/:lon)
            │   │   ├── <FavoriteButton>
            │   │   ├── <Alert> coordinate non valide
            │   │   ├── <FetchSpinner> / <FetchError>   (uno per ogni fetch)
            │   │   ├── <CurrentWeather>
            │   │   │   └── <WeatherIcon>
            │   │   ├── <Suspense> → <TemperatureChart>  (caricato con React.lazy)
            │   │   └── <DailyForecast>
            │   │       └── <WeatherIcon>
            │   ├── <Favorites>    (preferiti)
            │   │   └── <Alert> lista vuota / <FavoritesList>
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
8. In parallelo `CityWeather` chiama `useFetch()` una seconda volta con l'URL
   dell'API Forecast. Le due fetch sono indipendenti: ognuna ha il suo
   spinner e il suo errore.
9. `groupForecastByDay()` di `forecast.js` trasforma le 40 previsioni in un
   riepilogo per giorno, che arriva a `DailyForecast` come prop `days`.
10. Dagli stessi dati del forecast (nessuna fetch in più) `getHourlyTemps()`
    prepara i punti delle prossime 24 ore, che arrivano a `TemperatureChart`
    come prop `data`.

- `NotFound` legge il percorso con `useLocation()` e naviga con `useNavigate()`.

**Preferiti**

- Lo stato `favorites` vive in `Layout`, che lo condivide con tutta l'app tramite
  `FavoritesContext` insieme alle funzioni `isFavorite`, `toggleFavorite` e
  `removeFavorite`.
- I componenti lo leggono con `use(FavoritesContext)`: `CustomNavbar` (contatore),
  `Home` e `Favorites` (lista), `FavoriteButton` (stellina), `FavoritesList`.
- All'avvio i preferiti vengono letti dal `localStorage`; a ogni modifica un
  `useEffect` li salva di nuovo, così restano anche chiudendo il browser.
- Ogni città è identificata dalle sue coordinate (`lat,lon`), le stesse dell'URL.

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

### Step 5 – Previsioni dei prossimi giorni

- `weatherApi.js`: aggiunto l'URL dell'API gratuita **5 Day / 3 Hour Forecast**
  (`/data/2.5/forecast`), che restituisce 40 previsioni, una ogni 3 ore.
- `forecast.js`: `groupForecastByDay()` raggruppa le previsioni per **data locale
  della città**. Per ogni giorno calcola minima, massima, probabilità di pioggia
  massima e prende icona e descrizione della fascia più vicina a mezzogiorno.
  Oggi viene escluso (c'è già la card del meteo attuale). L'ultimo giorno di solito
  non è completo: viene segnato come "dati parziali".
- `DailyForecast`: card con i prossimi giorni (giorno, descrizione, icona,
  massima/minima, probabilità di pioggia). Mobile first: su smartphone un giorno
  per riga, da `md` in su i giorni sono colonne affiancate.
- `CityWeather`: seconda chiamata a `useFetch()` per le previsioni, con spinner
  ed errore separati da quelli del meteo attuale.
- `format.js`: aggiunta `formatDay()` (es. "domenica 13 dic").

### Step 6 – Grafico della temperatura

- `TemperatureChart`: componente dedicato con un grafico ad area di **Recharts**
  che mostra la temperatura delle prossime 24 ore (8 punti, uno ogni 3 ore).
  - `ResponsiveContainer`: il grafico si adatta alla larghezza dello schermo.
  - Tooltip personalizzato con ora, temperatura e descrizione al passaggio del
    mouse (o al tocco su mobile).
  - Una sola serie: niente legenda. Griglia leggera e linea da 2px.
  - Accessibilità: gli stessi dati sono in una tabella nascosta per gli
    screen reader.
- `forecast.js`: aggiunta `getHourlyTemps()`, che prepara i dati del grafico
  dalla stessa risposta dell'API Forecast (nessuna chiamata in più).
- `CityWeather`: il grafico compare tra il meteo attuale e i prossimi giorni.
- Nota: la build segnala un "chunk" più grande di 500 kB per via di Recharts.
  È solo un avviso, non un errore.

### Step 7 – Città preferite (funzionalità extra)

- `FavoritesContext` + stato in `Layout`: i preferiti sono condivisi da tutta
  l'app con il **Context API** (come `ThemeContext` della W10D3).
- `favoritesStorage.js`: salvataggio nel **localStorage**. Se il dato salvato è
  mancante o corrotto si riparte da una lista vuota invece di andare in errore.
- `FavoriteButton`: stellina (`FaStar` / `FaRegStar`) nella pagina di dettaglio
  per aggiungere o togliere la città.
- `FavoritesList`: elenco delle città salvate, cliccabili, con bottone per
  rimuoverle.
- Nuova rotta `/preferiti` con la pagina `Favorites`: se la lista è vuota mostra
  un **alert** con il link alla ricerca.
- Navbar: link "Preferiti" con il numero di città salvate.
- Home: sezione "Le tue città" sotto la ricerca, visibile solo se ci sono preferiti.

### Step 8 – Caricamento "lazy" del grafico

- `TemperatureChart` viene importato con `React.lazy()` invece che con un
  normale `import`. Vite mette il suo codice (e quello di Recharts) in un file
  separato, che il browser scarica **solo quando il grafico deve comparire**.
- `<Suspense fallback={<FetchSpinner />}>` mostra lo spinner nel frattempo.
- Risultato della build: il JavaScript iniziale passa da un unico file oltre i
  500 kB a 363 kB, il grafico sta in un file a parte da 415 kB e l'avviso
  "chunk più grande di 500 kB" non compare più. La home si apre più velocemente
  perché non scarica Recharts.
