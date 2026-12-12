# App Meteo – Progetto Settimana 10 (EPICODE FS0326)

Applicazione React per controllare il meteo delle città di tutto il mondo,
basata sulle API gratuite di [OpenWeatherMap](https://openweathermap.org/api).
Lo sfondo è una **scena animata che riproduce il meteo della città** (sole, luna
e stelle, nuvole, pioggia, neve, temporale, nebbia) con lo **skyline e il
monumento simbolo** delle città più famose.

![Landing page](docs/screenshot-home.png)

## Indice

- [Consegna](#consegna)
- [Funzionalità](#funzionalità)
- [Screenshot](#screenshot)
- [Tecnologie](#tecnologie)
- [Avvio del progetto](#avvio-del-progetto)
- [Deploy su Netlify](#deploy-su-netlify)
- [Struttura del progetto](#struttura-del-progetto-scaffolding)
- [Scaffolding logico](#scaffolding-logico)
- [Diario di sviluppo](#diario-di-sviluppo)
- [Crediti](#crediti)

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

## Funzionalità

**Ricerca e pagine**

- Ricerca della città in un form, solo al submit, con la lista delle città trovate
  (lo stesso nome può indicare più città) e alert se la città non esiste.
- Pagina di dettaglio `/meteo/:lat/:lon`: funziona anche ricaricandola o
  condividendo il link.
- Pagina `/preferiti` e alert 404 per gli indirizzi inesistenti.

**Meteo**

- Meteo attuale con icona, temperatura, minima/massima e 8 dettagli con icona:
  percepita, umidità, vento con direzione, pressione, alba, tramonto, visibilità,
  nuvolosità.
- Ora locale della città aggiornata in tempo reale, giorno/notte, fuso orario e
  differenza con l'ora dell'utente.
- Qualità dell'aria (indice 1-5 e inquinanti principali).
- Grafico della temperatura delle prossime 24 ore, con alba e tramonto.
- Previsioni dei prossimi giorni: cliccando un giorno il grafico ne mostra
  la temperatura.

**Extra**

- Città preferite salvate nel `localStorage`, mostrate come card con il meteo
  attuale (in home e in `/preferiti`).
- Scena meteo animata e skyline con 8 monumenti disegnati in SVG (Roma, Milano,
  Pisa, Parigi, Londra, New York, Sydney, Tokyo); nella landing tutti i monumenti
  in fila.
- Mobile first, contrasti verificati (WCAG AA), animazioni ridotte per chi ha
  attivato "riduci movimento".
- Grafico caricato con `React.lazy` per alleggerire il caricamento iniziale.

## Screenshot

| Pagina di dettaglio (desktop) | Mobile |
| :---: | :---: |
| ![Dettaglio di Parigi](docs/screenshot-dettaglio.png) | ![Dettaglio di Sydney su mobile](docs/screenshot-mobile.png) |

## Tecnologie

| Pacchetto       | Uso                                  |
| --------------- | ------------------------------------ |
| React 19 + Vite | Base dell'app                        |
| react-router    | Rotte (landing, dettaglio, 404)      |
| bootstrap / react-bootstrap | Layout e componenti UI   |
| react-icons     | Icone                                |
| recharts        | Grafico della temperatura            |
| Google Fonts    | Font Outfit                          |

## Avvio del progetto

```bash
npm install
cp .env.example .env   # poi inserisci la tua API key di OpenWeatherMap
npm run dev
```

La chiave va nel file `.env` come `VITE_OWM_API_KEY`. Il file `.env` è in
`.gitignore`, quindi la chiave non viene caricata su GitHub.

Altri comandi:

```bash
npm run build     # build di produzione nella cartella dist/
npm run preview   # anteprima della build
npm run lint      # controllo del codice con oxlint
```

## Deploy su Netlify

1. Su [Netlify](https://www.netlify.com/) scegli "Add new site" → "Import an
   existing project" e collega il repository GitHub.
2. Impostazioni di build: comando `npm run build`, cartella di pubblicazione `dist`.
3. In "Site configuration" → "Environment variables" aggiungi
   `VITE_OWM_API_KEY` con la tua chiave (il file `.env` non è su GitHub).
4. Il file `public/_redirects` dice a Netlify di rispondere con `index.html` a
   qualsiasi indirizzo: così le pagine come `/meteo/...` e `/preferiti` funzionano
   anche se ricaricate o aperte da un link.

Nota: con Vite la chiave finisce comunque nel codice JavaScript scaricato dal
browser. Per un progetto didattico con il piano gratuito va bene; in un'app vera
le chiamate andrebbero fatte passare da un server.

## Struttura del progetto (scaffolding)

```
Progetto-Settimana-10/
├── docs/                      # screenshot usati nel README
├── public/
│   ├── _redirects             # regola di Netlify per le rotte di React Router
│   └── favicon.svg            # icona: sole dietro una nuvola
├── src/
│   ├── components/
│   │   ├── AirQuality.jsx     # card con la qualità dell'aria
│   │   ├── common/
│   │   │   ├── FetchError.jsx   # alert rosso per errori di rete/API
│   │   │   └── FetchSpinner.jsx # spinner di caricamento
│   │   ├── CityResults.jsx    # lista delle città trovate da scegliere
│   │   ├── CityWeather.jsx    # pagina di dettaglio: legge lat/lon e scarica il meteo
│   │   ├── CurrentWeather.jsx # card con il meteo attuale e i dettagli
│   │   ├── CustomNavbar.jsx   # navbar con hamburger su mobile
│   │   ├── DailyForecast.jsx  # previsioni dei prossimi giorni
│   │   ├── FavoriteButton.jsx # stellina aggiungi/togli dai preferiti
│   │   ├── FavoriteCard.jsx   # card di una città preferita con il suo meteo
│   │   ├── Favorites.jsx      # pagina /preferiti
│   │   ├── FavoritesGrid.jsx  # griglia di card dei preferiti
│   │   ├── Footer.jsx         # crediti e fonte dati
│   │   ├── Home.jsx           # landing page con la ricerca
│   │   ├── Layout.jsx         # navbar + <Outlet /> + footer
│   │   ├── LocalClock.jsx     # ora locale, giorno/notte e fuso orario
│   │   ├── Monuments.jsx      # sagome SVG dei monumenti delle città famose
│   │   ├── NotFound.jsx       # alert 404 per pagina inesistente
│   │   ├── SearchForm.jsx     # form di ricerca (fetch solo al submit)
│   │   ├── Skyline.jsx        # palazzi + monumento in fondo alla scena
│   │   ├── TemperatureChart.jsx # grafico Recharts (24 ore o giorno scelto)
│   │   ├── WeatherDetails.jsx # griglia di dettagli con icona (riutilizzata)
│   │   ├── WeatherScene.jsx   # sfondo animato in base al meteo
│   │   └── WeatherIcon.jsx    # codice icona OpenWeatherMap → icona react-icons
│   ├── modules/
│   │   ├── cityLink.js        # indirizzo della pagina di dettaglio (con il nome)
│   │   ├── FavoritesContext.js # contesto React dei preferiti
│   │   ├── landmarks.js       # città con monumento e ricerca per coordinate
│   │   ├── favoritesStorage.js # lettura/scrittura dei preferiti nel localStorage
│   │   ├── forecast.js        # previsioni per giorno, dati del grafico, alba/tramonto
│   │   ├── format.js          # formattazione di orari, giorni, temperature, vento, visibilità, fuso orario
│   │   ├── scene.js           # dal codice meteo al tipo di scena da disegnare
│   │   ├── useFetch.js        # custom hook per le fetch con AbortController
│   │   └── weatherApi.js      # URL e funzioni per OpenWeatherMap
│   ├── styles/
│   │   ├── custom.css         # personalizzazione di Bootstrap: colori, vetro, font
│   │   └── scene.css          # cielo, sole, luna, nuvole, pioggia, neve, lampi, nebbia
│   ├── App.jsx                # definizione delle rotte
│   └── main.jsx               # entry point: BrowserRouter + CSS
├── .env                       # API key (NON su git)
├── .env.example               # modello del file .env
├── index.html                 # tema scuro di Bootstrap, font Outfit, meta description
├── package.json
├── vite.config.js
└── README.md
```

## Scaffolding logico

Come sono collegati tra loro i pezzi dell'app (aggiornato a ogni step).

### Rotte

| Percorso             | Componente    | Descrizione                             |
| -------------------- | ------------- | --------------------------------------- |
| `/`                  | `Home`        | Landing page: scena, ricerca, città da esplorare, preferiti |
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
            │   ├── <Home>         (index, landing page)
            │   │   ├── <WeatherScene> → <Skyline panorama> (tutti i monumenti)
            │   │   ├── <SearchForm>
            │   │   ├── <FetchSpinner> / <FetchError> / <Alert> città non trovata
            │   │   ├── <CityResults>
            │   │   ├── link "Città da esplorare"
            │   │   └── <FavoritesGrid> "Le tue città" (se ci sono preferiti)
            │   │       └── <FavoriteCard> × n → <WeatherIcon>, <WeatherDetails>
            │   ├── <CityWeather>  (meteo/:lat/:lon)
            │   │   ├── <WeatherScene> (sfondo animato, fisso dietro la pagina)
            │   │   │   └── <Skyline> → <Monument>
            │   │   ├── <FavoriteButton>
            │   │   ├── <Alert> coordinate non valide
            │   │   ├── <FetchSpinner> / <FetchError>   (uno per ogni fetch)
            │   │   ├── <CurrentWeather>
            │   │   │   ├── <LocalClock>
            │   │   │   ├── <WeatherIcon>
            │   │   │   └── <WeatherDetails>
            │   │   ├── <AirQuality>
            │   │   ├── <Suspense> → <TemperatureChart>  (caricato con React.lazy)
            │   │   └── <DailyForecast>
            │   │       └── <WeatherIcon>
            │   ├── <Favorites>    (preferiti)
            │   │   └── <Alert> lista vuota / <FavoritesGrid>
            │   └── <NotFound>     (*)
            │       ├── <WeatherScene> (nebbia) → <Skyline>
            │       └── <Alert> 404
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
5. Cliccando una città si va su `/meteo/:lat/:lon?nome=...` (`cityPath()`). `CityWeather` legge le
   coordinate dall'URL con `useParams()`, quindi la pagina funziona anche se
   viene ricaricata o condivisa.
   Il nome scelto viene letto con `useSearchParams()` e usato al posto di quello
   dell'API, che a volte è diverso (es. "Città di Sydney").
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
10. Una terza `useFetch()` chiama l'API Air Pollution: la risposta arriva ad
    `AirQuality` come prop `air`. Anche questa ha spinner ed errore propri.
11. `CityWeather` tiene nello stato il **giorno selezionato**: `DailyForecast`
    lo riceve come prop `selectedDate` e al clic chiama `onSelectDay(date)`.
12. Dagli stessi dati del forecast (nessuna fetch in più) `getHourlyTemps()`
    prepara i punti delle prossime 24 ore (oppure `getDayTemps()` quelli del giorno
    selezionato), che arrivano a `TemperatureChart` come prop `data` insieme al
    titolo e ad alba e tramonto (prop `sun`, presi dal meteo attuale).

- `NotFound` legge il percorso con `useLocation()` e naviga con `useNavigate()`.

**Preferiti**

- Lo stato `favorites` vive in `Layout`, che lo condivide con tutta l'app tramite
  `FavoritesContext` insieme alle funzioni `isFavorite`, `toggleFavorite` e
  `removeFavorite`.
- I componenti lo leggono con `use(FavoritesContext)`: `CustomNavbar` (contatore),
  `Home` e `Favorites`, `FavoriteButton` (stellina), `FavoritesGrid` e `FavoriteCard`.
- Ogni `FavoriteCard` chiama `useFetch()` con l'URL del meteo attuale della sua
  città: le card si caricano ognuna per conto suo.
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

### Step 9 – Qualità dell'aria e dettagli extra

- `weatherApi.js`: aggiunto l'URL dell'API gratuita **Air Pollution**
  (`/data/2.5/air_pollution`), che restituisce un indice da 1 a 5 e la
  concentrazione degli inquinanti.
- `AirQuality`: card con l'indice tradotto in parole (Buona, Discreta,
  Moderata, Scarsa, Pessima) in un badge colorato, più PM2.5, PM10, ozono e
  biossido di azoto in μg/m³. Il livello è sempre scritto, non indicato solo dal
  colore. Mobile first: 2 colonne su smartphone, 4 da `md` in su.
- `CityWeather`: terza chiamata a `useFetch()`, con spinner ed errore separati.
- `CurrentWeather`: aggiunti **direzione del vento** (es. "11 km/h NE"),
  **visibilità** in km e **nuvolosità** in percentuale. La griglia dei dettagli
  passa a 4 colonne da `md` in su.
- `format.js`: `formatWindDirection()` (gradi → punto cardinale in italiano) e
  `formatVisibility()` (metri → km).

### Step 10 – Bootstrap personalizzato e base grafica

- **Tema scuro di Bootstrap** attivato su tutta l'app con `data-bs-theme="dark"`
  in `index.html`: testi, bordi, alert e liste usano già colori adatti a uno
  sfondo scuro.
- **Font Outfit** da Google Fonts (`index.html`), impostato con la variabile
  `--bs-body-font-family`.
- `custom.css` – **Bootstrap personalizzato con CSS normale**:
  - palette "cielo" con variabili proprie (`--app-sky`, `--app-glass-bg`...) e
    variabili di Bootstrap sovrascritte (`--bs-primary`, `--bs-link-color`,
    `--bs-border-radius`, `--bs-focus-ring-color`...);
  - i bottoni `btn-primary` hanno i colori scritti a mano nel CSS compilato di
    Bootstrap, quindi sono state sovrascritte anche le variabili `--bs-btn-*`;
  - sfondo della pagina: cielo sfumato blu notte → blu;
  - effetto **vetro** (sfondo scuro trasparente + `backdrop-filter: blur`) su
    card, liste, alert e campo di ricerca;
  - navbar (`navbar-glass`, fissa in alto con `sticky='top'`) e footer
    (`footer-glass`) trasparenti;
  - ombra sui titoli che stanno direttamente sullo sfondo;
  - piccola animazione al passaggio sulle voci delle liste, disattivata per chi
    ha scelto "riduci movimento" nel sistema (`prefers-reduced-motion`).
- `TemperatureChart`: linea azzurro cielo e assi chiari, leggibili sul vetro.
- Contrasti verificati: tutti i testi sul vetro superano il rapporto 4.5:1
  richiesto dalle linee guida WCAG AA, anche nel punto più chiaro dello sfondo.

### Step 11 – Card meteo dei preferiti

- I preferiti non sono più una lista: ogni città è una **card con il suo meteo
  attuale** (icona, temperatura, descrizione, minima/massima e la griglia con
  tutte le icone dei dettagli), sia nella home ("Le tue città") sia in `/preferiti`.
- `FavoriteCard`: fa la propria fetch con `useFetch()`. Tutta la card è
  cliccabile (`stretched-link` di Bootstrap) e porta al dettaglio; il bottone ✕
  per rimuoverla resta cliccabile sopra il link (`position-relative z-1`).
- `FavoritesGrid`: griglia mobile first, 1 card per riga su smartphone, 2 da `md`,
  3 da `xl`. Sostituisce `FavoritesList`, che è stato eliminato.
- `WeatherDetails`: la griglia dei dettagli è stata spostata in un componente a
  parte, usato sia da `CurrentWeather` sia da `FavoriteCard` (versione `compact`),
  così il codice non è duplicato.
- **Nome della città**: il nome scelto nella ricerca viaggia nell'URL
  (`?nome=Sydney`) e viene mostrato al posto di quello dell'API, che a volte è
  diverso (es. "Città di Sydney"). Lo stesso nome viene salvato nei preferiti.
- `custom.css`: la card dei preferiti si alza leggermente al passaggio del mouse.

### Step 12 – Giorni delle previsioni cliccabili

- In `DailyForecast` ogni giorno è un `<button>` (usabile anche da tastiera, con
  `aria-pressed`). Cliccandolo, il **grafico mostra la temperatura di quel giorno**
  e il giorno resta evidenziato.
- Ricliccando lo stesso giorno, o con il bottone "Prossime 24 ore" nel grafico,
  si torna alla vista iniziale.
- `CityWeather` salva il giorno selezionato nello stato insieme alle coordinate:
  se si passa a un'altra città la selezione si azzera da sola.
- `forecast.js`: nuova `getDayTemps()`, che prende le previsioni di un giorno.

### Step 13 – Alba e tramonto nel grafico

- L'asse X del grafico ora è un **asse del tempo numerico** (secondi Unix) invece
  che a etichette: così alba e tramonto si disegnano nel punto esatto, anche tra
  due previsioni.
- Alba e tramonto sono **linee verticali tratteggiate gialle** (`ReferenceLine` di
  Recharts), con una legenda sotto il grafico (icone `WiSunrise` / `WiSunset` e
  orario). La legenda sta sotto e non sopra le linee, così su mobile i testi
  non si sovrappongono.
- `forecast.js`: `getSunEvents()` calcola le albe e i tramonti che cadono nel
  periodo del grafico. L'API dà quelli di oggi: per i giorni successivi si
  aggiungono 24 ore (l'orario reale cambia solo di pochi minuti al giorno).

### Step 14 – Ora locale e fuso orario

- `LocalClock`: tre badge sotto il nome della città:
  - **ora locale** della città, aggiornata ogni 30 secondi con `setInterval`
    (fermato nella funzione di pulizia di `useEffect` quando si esce dalla pagina);
  - **giorno o notte**, confrontando l'ora attuale con alba e tramonto (icona sole
    o luna);
  - **fuso orario** (es. "UTC+11") e **differenza con l'ora dell'utente**
    (es. "+10 ore rispetto a te", "+4 h 45 min" per i fusi con i minuti come il Nepal).
- `format.js`: `formatUtcOffset()` e `formatTimeDifference()`.

### Step 15 – Scena meteo animata

- `WeatherScene`: strato fisso dietro tutta la pagina di dettaglio (`position: fixed`,
  `z-index: -1`) che disegna il meteo della città, solo con HTML e CSS:
  - **cielo** sfumato diverso per ogni condizione, di giorno e di notte;
  - **sole** che pulsa, oppure **luna** a falce e **stelle** che brillano;
  - **nuvole** che scorrono (chiare, o scure se piove), più o meno numerose;
  - **pioggia**, **neve**, **lampi** del temporale e banchi di **nebbia**;
  - **velo della temperatura**: arancione sopra i 30°, brina ai bordi sotto lo 0.
- `scene.js`: `getScene()` ricava dal codice icona dell'API (`01d`, `10n`...) il tipo
  di scena e se è giorno o notte. `pseudoRandom()` genera posizioni "casuali" ma
  sempre uguali, così gocce e fiocchi non saltano a ogni render.
- **Mobile first**: sugli smartphone si disegna metà delle gocce e dei fiocchi.
- **Accessibilità**:
  - la scena è `aria-hidden`, perché è solo decorazione;
  - con "riduci movimento" le animazioni si fermano: le nuvole restano sparse nel
    cielo, pioggia, neve e lampi vengono nascosti;
  - sui cieli chiari (sereno, neve, nebbia di giorno) la scena mette un attributo
    sul `<body>` che scurisce il vetro di card e navbar. I contrasti restano sopra
    4.5:1 anche sul cielo più chiaro (neve di giorno).
- La barra in alto ("Nuova ricerca" e stellina) ora è su vetro, per leggerla su
  qualsiasi cielo.

### Step 16 – Skyline con i monumenti

- `Skyline`: in fondo alla scena meteo, un SVG con palazzi sullo sfondo (più
  chiari), il **monumento della città** e palazzi bassi in primo piano. Di notte
  alcune finestre si accendono. Le dimensioni dei palazzi sono "casuali" ma
  sempre uguali (`pseudoRandom()`).
- `Monuments.jsx`: 8 monumenti disegnati a mano in SVG, in stile silhouette:
  Colosseo (Roma), Duomo (Milano), Torre pendente e Duomo (Pisa), Tour Eiffel
  (Parigi), Big Ben e Parlamento (Londra), Statua della Libertà (New York),
  Opera House (Sydney), Tokyo Tower (Tokyo). Archi, finestre e orologio sono
  "bucati" con una **maschera SVG**. Le città senza monumento hanno uno skyline
  generico.
- `landmarks.js`: la città viene riconosciuta dalle **coordinate** (entro 40 km,
  formula dell'haversine), non dal nome: funziona con "Rome" e "Roma",
  "London" e "Londra".
- Posizione: su mobile il monumento è al centro; da `xl` in su le card si
  allineano a sinistra e il monumento si sposta a destra, nello spazio libero.
  Lo skyline ha la stessa proporzione del disegno (4:1), così sui desktop non
  viene tagliato; su mobile vengono tagliati solo i lati. In fondo alla pagina
  c'è uno spazio vuoto per vederlo tutto scorrendo fino alla fine.
- Verificato con screenshot di tutte e 8 le città (desktop) e su mobile (390 px).
- Correzioni emerse dagli screenshot:
  - la classe `text-capitalize` di Bootstrap metteva la maiuscola a ogni parola
    ("Cielo Sereno"): sostituita da `first-upper`, che mette maiuscola solo la
    prima lettera ("Cielo sereno");
  - il grafico mostrava solo i punti senza linea: animazione d'ingresso
    disattivata (`isAnimationActive={false}`).

### Step 17 – Landing page

- La home diventa una landing: titolo "Che tempo fa nel mondo?", ricerca al
  centro e la stessa **scena animata** della pagina di dettaglio, di giorno o di
  notte in base all'ora del dispositivo dell'utente.
- `Skyline` con l'opzione `panorama`: nella landing compaiono **tutti gli 8
  monumenti in fila**, rimpiccioliti.
- "Città da esplorare": un pulsante per ognuna delle città con il monumento.
- Sotto, le card dei preferiti.
- Su mobile sole e luna scendono sopra lo skyline, così non coprono il titolo.
- Pagina 404: stessa scena, con nebbia notturna ("ci si è persi"); l'alert
  resta quello rosso richiesto dalla consegna.

### Step 18 – Preparazione al deploy e README finale

- `public/_redirects` per Netlify (le rotte funzionano anche ricaricando).
- Favicon nuova (sole dietro una nuvola) al posto di quella di Vite.
- `meta description` in `index.html`.
- Footer un po' più scuro per leggerlo sopra lo skyline.
- README: indice, funzionalità, screenshot (cartella `docs/`), istruzioni per
  il deploy e crediti.

## Crediti

- Dati meteo: [OpenWeatherMap](https://openweathermap.org/) – API Geocoding,
  Current Weather, 5 Day / 3 Hour Forecast e Air Pollution (piano gratuito).
- Icone: [react-icons](https://react-icons.github.io/react-icons/) (Weather Icons
  di Erik Flowers, Font Awesome, Material Design).
- Font: [Outfit](https://fonts.google.com/specimen/Outfit) su Google Fonts.
- Grafico: [Recharts](https://recharts.org/).
- Scena meteo, skyline e monumenti: disegnati in CSS e SVG per questo progetto.
- Progetto della Settimana 10 del corso Full Stack Developer di EPICODE (FS0326).
