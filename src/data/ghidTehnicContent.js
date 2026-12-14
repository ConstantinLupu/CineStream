export const GHID_TEHNIC_DOC = {
  title: "CineStream — Ghid tehnic detaliat pentru proba practică",
  subtitle: "PROIECT FINAL · IT SCHOOL · PROMOȚIA 2026",
  description:
    "Aplicație web de căutare și gestionare a filmelor și serialelor",
  tagline:
    "Arhitectură · cod comentat · fluxuri de date · întrebări și răspunsuri · puncte slabe și remedieri",
  meta: [
    "Stack: React 18 · React Router 7 · Bootstrap 5 · Vite 6 · TMDB API",
    "Autor: Lupu Constantin",
    "Trainer: Cristian Barbu",
  ],
  chapters: [
    {
      id: "cap-1",
      title: "1. Rezumat și cifre cheie",
      blocks: [
        { type: "h3", text: "Introducere" },
        {
          type: "p",
          text: "CineStream este o aplicație web de tip Single Page Application, construită în React 18, cu navigare prin React Router 7 și interfață în Bootstrap 5, compilată cu Vite. Aplicația preia în timp real date de la TMDB API: filme și seriale în trend, căutare, detalii, distribuție și trailer YouTube. Titlurile preferate se salvează în localStorage și sunt partajate între pagini prin Context API. Pe lângă catalog, proiectul include o prezentare interactivă, o pagină de concluzii, un mini-joc quiz, un ghid tehnic integrat și o pagină 404 personalizată.",
        },
        { type: "h3", text: "Temă propusă – Aplicație de căutat filme" },
        {
          type: "p",
          text: "Am pornit de la ideea unui catalog de filme care să fie simplu de folosit, dar construit corect din punct de vedere tehnic. Interfața este împărțită în componente reutilizabile (Navbar, ShowCard) și pagini dedicate fiecărei rute. Datele vin din TMDB prin fetch și async/await; cele două pagini de titluri populare se cer în paralel cu Promise.all, iar la pagina de detalii un singur apel cu append_to_response aduce informațiile, distribuția și videoclipurile.\nStarea globală este foarte mică și clară: lista de favorite. Ea trăiește în App.jsx, este distribuită prin FavoritesContext și se sincronizează automat cu localStorage printr-un useEffect. Navigarea este instantanee, fără reîncărcarea paginii. Stilurile pornesc de la Bootstrap 5 (doar CSS, fără JavaScript-ul Bootstrap, ca să nu intre în conflict cu React), iar o temă proprie, bazată pe variabile CSS, suprascrie culorile Bootstrap. Proiectul este responsive: de la 1 coloană pe telefon la 6 pe desktop, cu meniu hamburger pe mobil.",
        },
        { type: "h3", text: "Cifre de reținut" },
        {
          type: "table",
          headers: ["Element", "Valoare"],
          rows: [
            [
              "Rute în router",
              "7 (/, /acasa, /show/:id, /favorites, /final, /games, *)",
            ],
            [
              "Fișiere sursă în src/",
              "14 (2 componente, 7 pagini, 1 fișier de date ghidTehnicContent.js, App.jsx, App.css, index.css, main.jsx)",
            ],
            [
              "Slide-uri în prezentarea integrată",
              "9, cu explorer de fișiere #1–#17",
            ],
            [
              "Titluri la prima încărcare",
              "până la 40 (2 pagini × 20, fără persoane)",
            ],
            ["Actori afișați la detalii", "primii 8"],
            [
              "Build de producție",
              "1599 module, JS ≈ 359 kB (≈ 109 kB gzip), CSS ≈ 238 kB (≈ 32 kB gzip), ≈ 4 secunde",
            ],
            [
              "Hooks folosite",
              "useState, useEffect, useContext, useParams, useLocation, useNavigate",
            ],
            ["Persistență", "localStorage, cheia cinestream_favs"],
          ],
        },
      ],
    },
    {
      id: "cap-2",
      title: "2. Contextul și cerințele proiectului",
      blocks: [
        {
          type: "p",
          text: "Proiectul este lucrarea finală a cursului de Web Development de la IT School (promoția 2026), sub îndrumarea trainerului Cristian Barbu. Tema este o aplicație de căutat filme. Aplicația a fost gândită ca produs de portofoliu și, în același timp, ca instrument de susținere a proiectului: de aceea este organizată în etape clare vizibile în bara de navigație.",
        },
        {
          type: "table",
          headers: ["Etapa / Secțiunea", "Rută / Acces", "Ce conține"],
          rows: [
            [
              "1. Prezentare",
              "/",
              "Prezentare tehnică interactivă în 9 slide-uri: echipa, arhitectura pe straturi, arborele de fișiere (#1–#17), ferestre modale cu cod explicat și linkuri către documentații",
            ],
            [
              "2. Căutare filme",
              "/acasa, /show/:id, /favorites, *",
              "Aplicația propriu-zisă: catalog, căutare, detalii cu trailer, favorite persistente, pagina 404",
            ],
            [
              "3. Final și mulțumiri",
              "/final",
              "Cele 10 module parcurse la curs și mulțumirile către trainer și IT School",
            ],
            [
              "4. Games",
              "/games",
              "Mini-joc quiz în HTML, CSS și JavaScript pur, integrat printr-un iframe",
            ],
            [
              "5. Ghid Tehnic",
              "Modal din Navbar / /games",
              "Documentația tehnică completă în 19 capitole, structurată în src/data/ghidTehnicContent.js",
            ],
          ],
        },
        {
          type: "p",
          text: "Aplicația este publicată pe Render (cinestream-server.onrender.com), codul se află pe GitHub (ConstantinLupu/CineStream-server), iar titlurile de test sugerate sunt „Imperiul Mafiei” și „În inima sălbăticiei”. Alegerea Bootstrap în locul Tailwind CSS este motivată prin faptul că Bootstrap a fost tehnologia studiată la curs.",
        },
      ],
    },
    {
      id: "cap-3",
      title: "3. Stack tehnologic și motivația alegerilor",
      blocks: [
        {
          type: "table",
          headers: ["Tehnologie", "Versiune", "Rol", "De ce am ales-o"],
          rows: [
            [
              "React",
              "^18.3.1",
              "Componente, hooks, Virtual DOM",
              "Interfață modulară; reutilizare (ShowCard apare în două pagini)",
            ],
            [
              "React Router DOM",
              "^7.18.7",
              "Navigare SPA, rute dinamice",
              "Rută dinamică /show/:id, wildcard *, Link fără refresh",
            ],
            [
              "Bootstrap",
              "^5.3.3 (instalat 5.3.9)",
              "Grid, carduri, butoane, spinner",
              "Studiat la curs; grid responsive gata făcut; mobile-first",
            ],
            [
              "lucide-react",
              "^0.468.0",
              "Iconițe SVG",
              "Iconițe ca componente React, scalabile, fără fișiere de imagine",
            ],
            [
              "Vite",
              "^6.0.3 (instalat 6.4.6)",
              "Dev server și build",
              "Pornire rapidă, HMR, variabile de mediu prin import.meta.env",
            ],
            [
              "@vitejs/plugin-react",
              "^4.3.4",
              "JSX și Fast Refresh",
              "Integrarea React în Vite",
            ],
            [
              "TMDB REST API v3",
              "—",
              "Sursa datelor",
              "Date reale: filme, seriale, postere, distribuție, trailere",
            ],
            [
              "localStorage",
              "—",
              "Persistența favoritelor",
              "Fără backend; datele rămân după închiderea browserului",
            ],
          ],
        },
        {
          type: "p",
          text: 'Din package.json se vede că proiectul este "type": "module" și are trei scripturi: dev (vite), build (vite build) și preview (vite preview). Există doar cinci dependențe de rulare, ceea ce menține aplicația ușoară.',
        },
      ],
    },
    {
      id: "cap-4",
      title: "4. Concepte fundamentale, explicate prin proiect",
      blocks: [
        {
          type: "table",
          headers: ["Concept", "Definiție scurtă", "Unde apare în proiect"],
          rows: [
            [
              "SPA",
              "Se încarcă un singur index.html; JavaScript schimbă ecranele fără reîncărcare",
              "index.html + RouterProvider",
            ],
            [
              "MPA (clasic)",
              "Fiecare link cere de la server alt fișier HTML și reîncarcă pagina",
              "Contrastul cu SPA (slide 1, modalul #1)",
            ],
            [
              "Componentă",
              "Funcție care întoarce JSX; piesă reutilizabilă de interfață",
              "Navbar, ShowCard, pagini",
            ],
            [
              "JSX",
              "Sintaxă asemănătoare HTML în JavaScript, transformată de Vite",
              "Toate fișierele .jsx",
            ],
            [
              "Virtual DOM",
              "Copie ușoară a DOM-ului; React calculează diferențele și actualizează doar ce s-a schimbat",
              "createRoot(...).render(...) în main.jsx",
            ],
            [
              "Props",
              "Date primite de la părinte, doar pentru citire",
              "show, isFavorite, onToggleFavorite",
            ],
            [
              "State",
              "Date proprii componentei; schimbarea lor redesenează componenta",
              "useState în HomePage, Navbar, App",
            ],
            [
              "Hook",
              "Funcție specială (use...) care dă componentelor funcționale stare și efecte",
              "useState, useEffect, useContext...",
            ],
            [
              "useEffect",
              "Rulează cod secundar (fetch, abonări) după randare, controlat de lista de dependențe",
              "Fetch inițial []; detalii [id]; sincronizare favorite [favorites]",
            ],
            [
              "Context API",
              "Partajează date global fără a le trimite prin props prin fiecare nivel",
              "FavoritesContext",
            ],
            [
              "Prop drilling",
              "Trimiterea repetată a props prin niveluri intermediare",
              "Problema pe care o evită Context-ul",
            ],
            [
              "Rutare client",
              "URL-ul schimbă componenta afișată, fără cerere către server",
              "createBrowserRouter",
            ],
            [
              "Parametru dinamic",
              "Parte variabilă din URL, citită cu useParams()",
              "/show/:id",
            ],
            [
              "Fetch API / async-await",
              "Cereri HTTP asincrone, citite secvențial cu await",
              "HomePage, MovieDetails",
            ],
            [
              "Promise.all",
              "Rulează mai multe promisiuni în paralel și așteaptă să se termine toate",
              "Încărcarea paginilor 1 și 2",
            ],
            [
              "REST API / JSON",
              "Server care răspunde la URL-uri cu date în format JSON",
              "TMDB v3",
            ],
            [
              "Variabile de mediu + fallback",
              "Valori de configurare externe (.env) cu valoare implicită de rezervă",
              ".env, import.meta.env.VITE_TMDB_API_KEY || '...'",
            ],
            [
              "Bundler",
              "Unește și optimizează modulele în fișiere finale",
              "Vite (build)",
            ],
            [
              "Responsive / mobile-first",
              "Design care pornește de la ecranul mic și se extinde",
              "Grid Bootstrap, d-none d-md-flex",
            ],
            [
              "Adapter Pattern",
              "Transformă un format de date în altul așteptat de consumator",
              "mapTmdbItem",
            ],
          ],
        },
      ],
    },
    {
      id: "cap-5",
      title: "5. Arhitectura aplicației",
      blocks: [
        { type: "h3", text: "5.1 Lanțul de montare" },
        {
          type: "code",
          text: `index.html            <div id='root'> + <script type='module' src='/src/main.jsx'>
 └─ main.jsx          StrictMode + createRoot(#root); importă CSS (Bootstrap, apoi tema)
     └─ App.jsx       useState(favorites) + FavoritesContext.Provider
         └─ RouterProvider  (router = createBrowserRouter([...7 rute...]))
             └─ Route wrapper (HomeRoute, DetailsRoute, FavoritesRoute, ...)
                 └─ PageWrapper  = Navbar + <main>{children}</main> + footer
                     └─ Pagina (HomePage, MovieDetails, Favorites, ...)
                         └─ ShowCard (componentă reutilizabilă)`,
        },
        { type: "h3", text: "5.2 Cine este părinte și cine este copil" },
        {
          type: "p",
          text: "• App este părintele tuturor: ține starea favorites și o distribuie prin FavoritesContext.\n• PageWrapper este părintele paginii active: primește pagina ca children și îi pune în jur Navbar-ul și footer-ul.\n• Navbar este copil al lui PageWrapper și primește prin props numai favoritesCount.\n• HomePage și Favorites sunt părinți pentru ShowCard: îi trimit show, isFavorite și onToggleFavorite.\n• MovieDetails primește favorites și onToggleFavorite de la DetailsRoute.",
        },
        { type: "h3", text: "5.3 Direcția datelor" },
        {
          type: "p",
          text: "Datele merg în jos (prin Context și props), iar evenimentele merg în sus (prin funcții primite ca props). ShowCard nu modifică niciodată lista de favorite: apelează onToggleFavorite(show), funcție definită în App. Aceasta este regula: favoritele au un singur proprietar.",
        },
        { type: "h3", text: "5.4 Straturile aplicației" },
        {
          type: "table",
          headers: ["Strat", "Responsabilitate", "Fișiere"],
          rows: [
            ["Intrare", "Pornire și montare", "index.html, main.jsx"],
            ["Orchestrare", "Router, context, layout", "App.jsx"],
            ["Prezentare (UI)", "Componente și pagini", "components/, pages/"],
            [
              "Date & Documentație",
              "Conținut structurat pentru Ghidul Tehnic",
              "src/data/ghidTehnicContent.js",
            ],
            [
              "Acces la date",
              "Cereri către TMDB, adaptare, erori",
              "în HomePage.jsx și MovieDetails.jsx",
            ],
            [
              "Persistență",
              "Salvare locală",
              "useEffect + localStorage în App.jsx",
            ],
            [
              "Tematizare",
              "Culori, utilitare, suprascrieri Bootstrap",
              "index.css, App.css",
            ],
            ["Resurse statice", "Imagini, joc", "public/"],
          ],
        },
      ],
    },
    {
      id: "cap-6",
      title: "6. Structura proiectului",
      blocks: [
        {
          type: "code",
          text: `CineStream — Aplicație de căutat filme (Proiect Final)/
├─ index.html              documentul HTML unic al SPA
├─ package.json            dependențe + scripturi dev / build / preview
├─ package-lock.json       versiuni exacte, reproductibil cu 'npm ci'
├─ vite.config.js          defineConfig({ plugins: [react()] })
├─ .env                    VITE_TMDB_API_KEY (inclus pt. evaluare; izolat în producție)
├─ README.md               documentația proiectului
├─ public/                 servit direct din rădăcina site-ului
│   ├─ CB.png  LC.jpg      portrete trainer / cursant
│   ├─ favicon.svg  icons.svg
│   └─ games/              index.joc.html, page2.joc.html,
│                          script.joc.js, styles.joc.css
└─ src/
    ├─ main.jsx            punctul de intrare React
    ├─ App.jsx             Context + router + PageWrapper
    ├─ index.css           tema CineStream + clase utilitare
    ├─ App.css             reguli CSS complementare
    ├─ data/               ghidTehnicContent.js
    ├─ components/         Navbar.jsx, ShowCard.jsx
    └─ pages/              Presentation, HomePage, MovieDetails,
                           Favorites, FinalPage, GamePage, Page404`,
        },
        {
          type: "p",
          text: "De ce public/ separat de src/? Fișierele din src/ trec prin Vite (sunt procesate, optimizate, primesc hash în nume). Fișierele din public/ sunt copiate neschimbate și se cer direct de la rădăcină, de exemplu /CB.png sau /games/index.joc.html. Jocul este în public/ tocmai pentru că este o mini-aplicație statică, independentă de React.",
        },
      ],
    },
    {
      id: "cap-7",
      title: "7. Analiza fișier cu fișier (cod comentat)",
      blocks: [
        { type: "h3", text: "7.1 index.html" },
        {
          type: "p",
          text: 'Singurul document HTML real. Conține lang="ro", codificarea UTF-8 (pentru diacritice), meta viewport (obligatoriu pentru responsive pe telefon), favicon-ul și titlul. În <body> există un singur <div id="root"> și un <script type="module" src="/src/main.jsx">.\n„Browserul încarcă acest fișier o singură dată. De aici încolo, toată navigarea o face JavaScript-ul, prin React și React Router.”',
        },
        { type: "h3", text: "7.2 main.jsx" },
        {
          type: "code",
          text: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';   // 1. Bootstrap
import './index.css';                              // 2. tema proprie (suprascrie)
import App from './App.jsx';

const rootElement = document.getElementById('root');
createRoot(rootElement).render(
  <StrictMode><App /></StrictMode>
);`,
        },
        {
          type: "p",
          text: "Ordinea importurilor CSS contează: index.css vine după Bootstrap ca regulile lui să câștige în cascadă. StrictMode rulează unele verificări de două ori, doar în dezvoltare. Se importă doar CSS-ul Bootstrap, nu bootstrap.js, deoarece JavaScript-ul Bootstrap manipulează DOM-ul direct și ar intra în conflict cu Virtual DOM-ul React.",
        },
        { type: "h3", text: "7.3 App.jsx: cel mai important fișier" },
        {
          type: "code",
          text: `// a) Starea favoritelor cu inițializare leneșă
const [favorites, setFavorites] = useState(() => {
  try {
    const saved = localStorage.getItem('cinestream_favs');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});

// b) Sincronizarea cu localStorage
useEffect(() => {
  localStorage.setItem('cinestream_favs', JSON.stringify(favorites));
}, [favorites]);

// c) Adăugare sau eliminare (toggle)
const toggleFavorite = (show) => {
  setFavorites((prev) => {
    const exists = prev.some((item) => item.id === show.id);
    if (exists) return prev.filter((item) => item.id !== show.id);
    return [...prev, show];
  });
};`,
        },
        {
          type: "p",
          text: "App.jsx creează FavoritesContext, ține starea favoritelor cu inițializare leneșă, sincronizează modificările cu localStorage, definește routerul în afara componentei App (7 rute, inclusiv /show/:id și wildcard *) și oferă layout-ul comun prin PageWrapper (min-vh-100 d-flex flex-column).",
        },
        {
          type: "h3",
          text: "7.4 components/Navbar.jsx & components/ShowCard.jsx",
        },
        {
          type: "p",
          text: '• Navbar.jsx: folosește useLocation() pentru ruta activă, parcurge navLinks cu .map(), afișează insigna numerică pentru favorite doar când badge > 0, comută meniul mobil cu useState(mobileMenuOpen) + clase Bootstrap (d-none d-md-flex / d-md-none) și include butonul „5. Ghid Tehnic”.\n• ShowCard.jsx: componentă reutilizabilă folosită în HomePage și Favorites. Folosește optional chaining (?.), imagini de rezervă, loading="lazy", e.preventDefault() pe butonul inimă și <Link to={`/show/${show.id}`}>.',
        },
        { type: "h3", text: "7.5 pages/HomePage.jsx & pages/MovieDetails.jsx" },
        {
          type: "code",
          text: `// Strategia hibridă API Key (.env + fallback pentru rulare locală)
const TMDB_API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "6de5a3dd794ccaaae7f3a996ab4f0137";

// Adapter Pattern în HomePage.jsx
function mapTmdbItem(item) {
  return {
    id: item.id,
    name: item.title || item.name || 'Titlu indisponibil',
    image: item.poster_path ? { medium: TMDB_IMAGE_BASE + item.poster_path } : null,
    rating: { average: item.vote_average ? item.vote_average.toFixed(1) : null },
    premiered: item.release_date || item.first_air_date || null,
  };
}

// Încărcare paralelă (Promise.all)
const [res1, res2] = await Promise.all([
  fetch(BASE + '/trending/all/week?api_key=' + KEY + '&language=ro-RO&page=1'),
  fetch(BASE + '/trending/all/week?api_key=' + KEY + '&language=ro-RO&page=2'),
]);`,
        },
        {
          type: "p",
          text: "• HomePage.jsx: unifică filmele și serialele prin mapTmdbItem, elimină dublurile cu Map, caută dinamic pe /search/multi cu encodeURIComponent(query) și suportă paginarea prin butonul „Încarcă mai multe titluri”.\n• MovieDetails.jsx: extrage :id prin useParams(), verifică /tv/:id cu fallback automat pe /movie/:id, folosește append_to_response=credits,videos pentru un singur apel JSON, aplică fallback lingvistic (ro-RO → en-US) și afișează primii 8 actori + trailerul oficial YouTube în ratio ratio-16x9.",
        },
        {
          type: "h3",
          text: "7.6 Favorites, FinalPage, GamePage, Page404, Presentation",
        },
        {
          type: "p",
          text: "• Favorites.jsx: citește starea globală și permite eliminarea individuală din listă.\n• FinalPage.jsx: randează cele 10 module LEARNED_MODULES și mulțumirile.\n• GamePage.jsx: încarcă /games/index.joc.html într-un iframe resetabil prin key={reloadKey} și include vizualizarea acestui ghid.\n• Page404.jsx: tratează rutele inexistente (*) cu Link spre /acasa și navigate(-1).\n• Presentation.jsx: motorul prezentării pe 9 slide-uri cu zoom (85%–145%), navigare din tastatură și explorer de fișiere #1–#17.",
        },
      ],
    },
    {
      id: "cap-8",
      title: "8. Fluxuri complete: ce se întâmplă pas cu pas",
      blocks: [
        {
          type: "p",
          text: '1. Deschiderea /acasa: index.html încarcă bundle-ul JS → main.jsx montează App → App citește favoritele din localStorage → HomePage pornește două cereri Promise.all către /trending/all/week → datele sunt filtrate, adaptate și deduplicate → apare gridul ShowCard.\n2. O căutare: input controlat (searchInput) → handleSearchSubmit cu e.preventDefault() → cerere către /search/multi?query=... → afișarea rezultatelor.\n3. Click pe „Vezi Detalii”: <Link to="/show/1399"> schimbă URL-ul fără refresh → useParams() citește id → cerere cu append_to_response=credits,videos → afișare poster, distribuție și trailer.\n4. Adăugarea la favorite: click pe inimă → toggleFavorite din App actualizează favorites → Context notifică Navbar (insigna) și ShowCard → useEffect([favorites]) salvează în localStorage.\n5. Reîncărcarea paginii (refresh): inițializatorul leneș din useState citește cheia cinestream_favs din localStorage și reface lista.',
        },
      ],
    },
    {
      id: "cap-9",
      title: "9. Integrarea TMDB API",
      blocks: [
        {
          type: "table",
          headers: ["Scop", "Endpoint", "Parametri importanți"],
          rows: [
            [
              "Titluri populare",
              "GET /trending/all/week",
              "language=ro-RO, page=1 și 2 în paralel; apoi page+1",
            ],
            [
              "Căutare",
              "GET /search/multi",
              "query (cu encodeURIComponent), page, language=ro-RO",
            ],
            [
              "Detalii serial",
              "GET /tv/{id}",
              "append_to_response=credits,videos, include_video_language=ro,en,null",
            ],
            ["Detalii film", "GET /movie/{id}", "aceiași parametri"],
            ["Sinopsis de rezervă", "GET /{tv|movie}/{id}", "language=en-US"],
            [
              "Poster",
              "https://image.tmdb.org/t/p/w500 + poster_path",
              "w500 = lățime 500 px",
            ],
          ],
        },
        {
          type: "p",
          text: "Gestionarea erorilor de rețea: Pattern-ul try { ... } catch (err) { setError(...) } finally { setLoading(false) } verifică explicit response.ok (pentru că fetch nu aruncă excepție la 404 sau 500) și afișează mesaje clare în alert alert-danger.",
        },
      ],
    },
    {
      id: "cap-10",
      title: "10. Rutarea (React Router)",
      blocks: [
        {
          type: "table",
          headers: ["Cale", "Pagină", "Detalii"],
          rows: [
            ["/", "Presentation", "errorElement → 404; fără PageWrapper"],
            ["/acasa", "HomePage", "catalog și căutare"],
            [
              "/show/:id",
              "MovieDetails",
              "parametru dinamic citit cu useParams()",
            ],
            ["/favorites", "Favorites", "listă persistentă"],
            ["/final", "FinalPage", "concluzii, 10 module"],
            ["/games", "GamePage", "iframe cu jocul din public/games/"],
            ["*", "Page404", "wildcard pentru orice adresă necunoscută"],
          ],
        },
        {
          type: "p",
          text: "Link schimbă ruta în interiorul SPA fără cerere către server (spre deosebire de <a>). În producție (Render), regula de rewrite /* → /index.html asigură funcționarea la refresh pe orice rută.",
        },
      ],
    },
    {
      id: "cap-11",
      title: "11. Stările interfeței (loading, eroare, gol)",
      blocks: [
        {
          type: "table",
          headers: ["Stare", "Cum o semnalizează", "Unde"],
          rows: [
            [
              "Încărcare",
              "spinner-border + text „Se încarcă...” + visually-hidden",
              "HomePage, MovieDetails",
            ],
            [
              "Încărcare suplimentară",
              "buton dezactivat cu spinner-border-sm",
              "„Încarcă mai multe titluri”",
            ],
            [
              "Eroare",
              "alert alert-danger cu mesaj; card cu buton „Înapoi la catalog”",
              "ambele pagini",
            ],
            [
              "Gol",
              "card cu „Nu am găsit niciun rezultat” + buton resetare / invitație spre catalog",
              "HomePage, Favorites",
            ],
            [
              "Date lipsă",
              "valori de rezervă: N/A, imagine de rezervă, „Titlu indisponibil”",
              "ShowCard, MovieDetails",
            ],
          ],
        },
      ],
    },
    {
      id: "cap-12",
      title: "12. Stilizare, tematizare și responsive",
      blocks: [
        {
          type: "table",
          headers: ["Variabilă", "Culoare", "Rol"],
          rows: [
            ["--cs-bg", "#F7F5F0", "fundal pagină (crem)"],
            [
              "--cs-primary",
              "#365B52",
              "verde principal: butoane, linkuri active",
            ],
            ["--cs-dark", "#1F3A34", "verde închis: titluri, text"],
            ["--cs-accent", "#C86D51", "teracotă: accente, inimi, insigne"],
            ["--cs-border", "#E5E0D8", "borduri discrete"],
          ],
        },
        {
          type: "table",
          headers: [
            "Breakpoint Bootstrap",
            "Lățime minimă",
            "Efect în aplicație",
          ],
          rows: [
            ["(implicit)", "0 px", "1 card pe rând; meniu hamburger"],
            ["sm", "576 px", "2 carduri pe rând"],
            ["md", "768 px", "3 carduri pe rând; apare meniul orizontal"],
            ["lg", "992 px", "6 carduri pe rând"],
          ],
        },
      ],
    },
    {
      id: "cap-13",
      title: "13. Mini-jocul (Etapa 4)",
      blocks: [
        {
          type: "p",
          text: "Jocul „Ultimul Clopoțel – Promoția Web Development 2026” este o aplicație independentă în HTML, CSS și JavaScript pur (public/games/), izolată într-un iframe pentru a nu intra în conflict cu starea React sau stilurile globale.\n• Structură: 10 întrebări (2 de rating pentru trainer și colegi + întrebări grilă și bonus despre HTML, CSS, Bootstrap și JavaScript).\n• Funcții principale: loadQuestion(), handleRatingAnswer(), handleMultipleAnswer(), handleBonusAnswer(), showFinalScreen().\n• Personaj animat SVG: setCharacterMood('happy' | 'sad' | 'neutral', text) modifică expresia și brațele personajului în timp real.\n• Manipulare DOM clasică: document.getElementById, createElement, addEventListener, classList.add('d-none').",
        },
      ],
    },
    {
      id: "cap-14",
      title: "14. Prezentarea integrată (Etapa 1)",
      blocks: [
        {
          type: "p",
          text: "Pagina / este o prezentare construită direct în aplicație, cu 9 slide-uri, controale de zoom (85%–145%), navigare din tastatură (ArrowLeft, ArrowRight, Escape) și un explorer interactiv al arborelui de fișiere (#1–#17) cu linkuri către documentațiile oficiale.",
        },
        {
          type: "table",
          headers: ["#", "Fișier", "#", "Fișier"],
          rows: [
            ["1", "index.html", "10", "index.css"],
            ["2", "main.jsx", "11", "Presentation.jsx"],
            ["3", "App.jsx", "12", ".env și .gitignore (fallback API)"],
            ["4", "Navbar.jsx", "13", "FinalPage.jsx"],
            ["5", "ShowCard.jsx", "14", "GamePage.jsx"],
            [
              "6",
              "HomePage.jsx",
              "15",
              "resurse public/ (CB.png, LC.jpg, favicon, icons)",
            ],
            ["7", "MovieDetails.jsx", "16", "Page404.jsx"],
            ["8", "Favorites.jsx", "17", "ghidTehnicContent.js"],
            ["9", "App.css", "—", "—"],
          ],
        },
      ],
    },
    {
      id: "cap-15",
      title: "15. Securitate & Configurare API Key",
      blocks: [
        {
          type: "p",
          text: '• Strategia hibridă API Key: aplicația citește cu prioritate variabila VITE_TMDB_API_KEY (configurată în Environment Variables în producție pe Render și inclusă în fișierul .env din acest repository de evaluare pentru rulare locală imediată), completată de o cheie de rezervă (fallback: import.meta.env.VITE_TMDB_API_KEY || "...") în cod.\n• Strategie producție vs. evaluare (.env & .gitignore): în producție, fișierele .env sunt excluse din Git prin .gitignore și setate doar pe server; pentru acest proiect de evaluare, .env este inclus intenționat pentru pornire plug-and-play la testare.\n• Linkurile externe folosesc rel="noopener noreferrer"; trailerele folosesc youtube-nocookie.com.\n• Datele din localStorage sunt citite în try/catch, iar parametrii de căutare sunt codificați cu encodeURIComponent.\n• Observație arhitecturală: deoarece aplicația este doar frontend (SPA), variabilele VITE_* sunt incluse în bundle la build — iar pentru ascunderea completă a cheii față de browser ar fi necesar un mic proxy backend.',
        },
      ],
    },
    {
      id: "cap-16",
      title: "16. Build, deploy și performanță",
      blocks: [
        {
          type: "code",
          text: `vite v6.4.6 building for production...
✓ 1599 modules transformed.
dist/index.html                   0.83 kB │ gzip:   0.50 kB
dist/assets/index-*.css         237.88 kB │ gzip:  32.47 kB
dist/assets/index-*.js          359.01 kB │ gzip: 108.60 kB
✓ built in ~4 s`,
        },
        {
          type: "p",
          text: '• Deploy pe Render: conectat la GitHub (ConstantinLupu/CineStream-server), Build Command: npm install && npm run build, Publish Directory: dist, plus regula Rewrite /* → /index.html.\n• Optimizări prezente: cereri paralele Promise.all, append_to_response, loading="lazy", paginare la cerere și deduplicare cu Map.',
        },
      ],
    },
    {
      id: "cap-17",
      title: "17. De reținut! - Întrebări și răspunsuri tehnice",
      blocks: [
        {
          type: "p",
          text: `1. Ce este React și de ce l-am folosit? — Bibliotecă JS bazată pe componente; permite reutilizarea ShowCard și actualizarea automată a UI-ului la schimbarea stării.
2. Ce este o componentă? — Funcție care primește props și întoarce JSX (Navbar, ShowCard, HomePage).
3. Diferența dintre props și state? — Props vin de la părinte (read-only); state aparține componentei și declanșează re-randare la modificare.
4. Ce face useEffect și lista de dependențe? — Rulează efecte secundare după randare: [] la montare, [id] la schimbarea titlului, [favorites] la salvarea în localStorage.
5. De ce key în .map()? — Identifică stabil fiecare element din listă (show.id) pentru actualizări eficiente în Virtual DOM.
6. Ce este Virtual DOM? — Reprezentare în memorie a DOM-ului; React aplică în DOM-ul real doar diferențele.
7. Ce este un input controlat? — Input a cărui valoare este legată de state (value + onChange).
8. De ce nu modificăm array-ul direct (push)? — React detectează schimbarea prin referință nouă (filter, spread).
9. De ce inițializare leneșă la useState? — Funcția pasată lui useState citește localStorage o singură dată, la prima randare.
10. Ce face StrictMode? — Rulează verificări suplimentare în dezvoltare; nu are efect în producție.
11. De ce Context API și nu Redux? — Avem o singură stare globală simplă (favorites), rezolvată nativ fără dependențe extra.
12. Ce este prop drilling? — Trimiterea props prin componente intermediare; evitată prin FavoritesContext.
13. Cum se actualizează Navbar-ul la adăugarea unui favorit? — App actualizează state-ul → Context transmite noul favoritesCount → PageWrapper îl trimite ca prop către Navbar.
14. Ce este un SPA? — Un singur document HTML în care JavaScript schimbă ecranele fără reîncărcare.
15. Cum funcționează /show/:id? — :id este parametru dinamic citit în MovieDetails cu useParams().
16. Diferența dintre Link și <a>? — Link navighează intern fără refresh; <a> reîncarcă pagina de la server.
17. Ce face ruta *? — Prinde orice adresă necunoscută și afișează Page404.
18. Ce se întâmplă la refresh pe /acasa în producție? — Regula rewrite /* → /index.html servește aplicația, apoi React Router preia ruta.
19. Ce face navigate(-1)? — Revine cu un pas în istoricul browserului.
20. Ce este async/await? — Sintaxă clară peste Promises pentru operații asincrone fără blocarea interfeței.
21. Ce face Promise.all? — Pornește mai multe cereri simultan și așteaptă finalizarea tuturor.
22. De ce verifici response.ok? — fetch nu aruncă eroare pentru statusuri HTTP 404/500.
23. Ce face try/catch/finally? — try execută cererea, catch prinde eroarea, finally oprește spinner-ul indiferent de rezultat.
24. De ce append_to_response? — Aduce detalii, distribuție și trailere într-un singur apel JSON.
25. Ce este encodeURIComponent? — Codifică spațiile și diacriticele pentru a fi valide într-un URL.
26. Cum evită aplicația dublurile? — Prin deduplicateShows folosind structura Map cu id unic.
27. Ce înseamnă Adapter Pattern în proiect? — mapTmdbItem unifică structura filmelor și serialelor într-un format comun.
28. De ce nu ai importat JavaScript-ul Bootstrap? — Manipulează DOM-ul direct și ar intra în conflict cu Virtual DOM-ul React.
29. Cum este bazat grid-ul Bootstrap? — Pe 12 coloane și breakpoint-uri (sm, md, lg), folosind row-cols-* pentru carduri.
30. Cum ai personalizat Bootstrap? — Suprascriind variabilele CSS (--bs-* și --cs-*) în :root după importul Bootstrap.
31. Ce înseamnă mobile-first? — Pornim de la stilul pentru telefon (1 coloană) și extindem pe ecrane mai mari (md, lg).
32. Ce este .env și prefixul VITE_? — Fișier de configurare extern; Vite expune clientului doar variabilele cu prefix VITE_. În producție se setează pe server (Render), iar în acest repo de evaluare .env este inclus alături de o cheie fallback pentru rulare locală imediată.
33. Este cheia API ascunsă utilizatorului? — Într-o aplicație exclusiv frontend (SPA), variabilele VITE_* ajung în bundle-ul din browser; pentru ascundere completă ar fi necesar un proxy backend.
34. Ce face .gitignore? — Exclude din repository-ul Git folderele generate (node_modules, dist) și fișierele locale de configurare (.env.local; iar în producție și .env).
35. Ce este package-lock.json? — Fixează versiunile exacte ale dependințelor pentru instalări identice.
36. De ce Vite? — Pornire instantanee, HMR și build optimizat.
37. Cum ai publicat aplicația? — Pe Render din repository-ul GitHub, cu VITE_TMDB_API_KEY în Environment Variables.
38. Ce ai face diferit cu mai mult timp? — Rută /show/:mediaType/:id, layout route cu Outlet, AbortController și proxy backend.
39. De ce localStorage și nu bază de date? — Aplicația nu are backend/conturi; localStorage păstrează preferințele local în browser.
40. Cum ai testat aplicația? — Căutări variate, titluri fără poster/sinopsis în română, simulare erori API, refresh pentru persistență și testare responsive.`,
        },
      ],
    },
    {
      id: "cap-18",
      title: "18. Îmbunătățiri viitoare",
      blocks: [
        {
          type: "table",
          headers: ["Idee", "Beneficiu", "Dificultate"],
          rows: [
            [
              "Proxy backend pentru cheia TMDB",
              "cheia nu mai ajunge în browser",
              "medie",
            ],
            [
              "Rută /show/:mediaType/:id",
              "elimină coliziunea de id și o cerere",
              "mică",
            ],
            ["Layout route cu Outlet", "cod mai curat, fără repetiție", "mică"],
            [
              "Filtre pe gen, an, notă (/discover)",
              "căutare mai utilă",
              "medie",
            ],
            [
              "Debounce și AbortController",
              "UX și corectitudine la căutare",
              "mică",
            ],
            ["React.lazy + Suspense", "pachet inițial mai mic", "mică"],
            [
              "Conturi de utilizator și favorite în cloud",
              "sincronizare între dispozitive",
              "mare",
            ],
            [
              "Teste (Vitest + Testing Library)",
              "încredere la modificări",
              "medie",
            ],
            ["Mod întunecat", "confort vizual (variabilele CSS ajută)", "mică"],
            ["TypeScript", "tipuri pentru obiectele TMDB", "medie"],
          ],
        },
      ],
    },
    {
      id: "cap-19",
      title: "19. Anexe: comenzi și documentații oficiale",
      blocks: [
        { type: "h3", text: "Comenzi utile" },
        {
          type: "code",
          text: `npm install                      # instalează dependențele
npm run dev                      # server de dezvoltare
npm run build                    # build de producție în dist/
npm run preview                  # previzualizare locală a build-ului
git ls-files .env                # în producție nu apare; aici este inclus pt. evaluare`,
        },
        { type: "h3", text: "Documentații oficiale" },
        {
          type: "table",
          headers: ["Tema", "Resursă"],
          rows: [
            ["React (hooks, componente)", "react.dev/reference/react"],
            ["React Router", "reactrouter.com"],
            ["Bootstrap 5", "getbootstrap.com/docs/5.3"],
            ["Vite și variabile de mediu", "vite.dev/guide"],
            ["TMDB API", "developer.themoviedb.org"],
            ["Fetch API, localStorage, CSS", "developer.mozilla.org"],
            ["Lucide React", "lucide.dev/guide/packages/lucide-react"],
          ],
        },
        { type: "h3", text: "Glosar rapid" },
        {
          type: "table",
          headers: ["Termen", "Pe scurt"],
          rows: [
            [
              "HMR",
              "Hot Module Replacement: modificările apar în browser fără reîncărcare completă",
            ],
            ["Bundle", "fișierul JavaScript final rezultat din build"],
            [
              "gzip",
              "compresie aplicată la transfer; indică mărimea reală descărcată",
            ],
            ["JSX", "sintaxă HTML-în-JavaScript pentru React"],
            [
              "Hook",
              "funcție use... care dă stare și efecte componentelor funcționale",
            ],
            [
              "Endpoint",
              "adresă URL a unui API care întoarce un anumit tip de date",
            ],
            [
              "Rewrite",
              "regulă de server care servește index.html pentru orice cale",
            ],
            [
              "XSS",
              "injectarea de script în pagină; React escapează implicit textul din JSX",
            ],
          ],
        },
      ],
    },
  ],
};
