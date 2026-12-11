import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Film,
  GraduationCap,
  UserCheck,
  FileCode,
  Layers,
  LayoutTemplate,
  Search,
  Heart,
  Code2,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  Wrench,
  Sparkles,
  Terminal,
  FolderTree,
  Palette,
  KeyRound,
  ShieldCheck,
  Gamepad2,
  Image as ImageIcon,
  ExternalLink,
} from "lucide-react";

const FULL_PROJECT_TREE = [
  {
    text: "CineStream — Aplicație de căutat filme (Proiect Final)",
    type: "root",
    level: 0,
  },
  {
    text: "node_modules/",
    type: "muted",
    level: 1,
    note: "pachete instalate (React, Router, Bootstrap 5, Lucide)",
  },
  {
    text: "public/",
    type: "folder",
    level: 1,
    note: "fișiere statice publice",
  },
  {
    text: "games/",
    type: "folder",
    level: 2,
    note: "resurse statice joc",
  },
  {
    text: "index.joc.html",
    type: "file",
    level: 3,
    note: "pagina principală a jocului",
  },
  {
    text: "page2.joc.html",
    type: "file",
    level: 3,
    note: "pagina secundară a jocului",
  },
  {
    text: "script.joc.js",
    type: "file",
    level: 3,
    note: "logica JavaScript a jocului",
  },
  {
    text: "styles.joc.css",
    type: "file",
    level: 3,
    note: "stilizarea CSS a jocului",
  },
  {
    text: "CB.png",
    type: "interactive",
    level: 2,
    fileKey: "publicAssets",
    badge: "15",
  },
  {
    text: "favicon.svg",
    type: "interactive",
    level: 2,
    fileKey: "publicAssets",
    badge: "15",
  },
  {
    text: "icons.svg",
    type: "interactive",
    level: 2,
    fileKey: "publicAssets",
    badge: "15",
  },
  {
    text: "LC.jpg",
    type: "interactive",
    level: 2,
    fileKey: "publicAssets",
    badge: "15",
  },
  {
    text: "src/",
    type: "folder",
    level: 1,
    note: "codul sursă al aplicației",
  },
  {
    text: "assets/",
    type: "folder",
    level: 2,
  },
  {
    text: "hero.png",
    type: "file",
    level: 3,
  },
  {
    text: "react.svg",
    type: "file",
    level: 3,
  },
  {
    text: "vite.svg",
    type: "file",
    level: 3,
  },
  {
    text: "components/",
    type: "folder",
    level: 2,
    note: "componente reutilizabile",
  },
  {
    text: "Navbar.jsx",
    type: "interactive",
    level: 3,
    fileKey: "navbarJsx",
    badge: "4",
  },
  {
    text: "ShowCard.jsx",
    type: "interactive",
    level: 3,
    fileKey: "showCardJsx",
    badge: "5",
  },
  {
    text: "data/",
    type: "folder",
    level: 2,
    note: "conținut structurat",
  },
  {
    text: "ghidTehnicContent.js",
    type: "interactive",
    level: 3,
    fileKey: "ghidTehnicJs",
    badge: "17",
  },
  {
    text: "pages/",
    type: "folder",
    level: 2,
    note: "paginile & rutele SPA",
  },
  {
    text: "Favorites.jsx",
    type: "interactive",
    level: 3,
    fileKey: "favoritesJsx",
    badge: "8",
  },
  {
    text: "FinalPage.jsx",
    type: "interactive",
    level: 3,
    fileKey: "finalPageJsx",
    badge: "13",
  },
  {
    text: "GamePage.jsx",
    type: "interactive",
    level: 3,
    fileKey: "gamePageJsx",
    badge: "14",
  },
  {
    text: "HomePage.jsx",
    type: "interactive",
    level: 3,
    fileKey: "homePageJsx",
    badge: "6",
  },
  {
    text: "MovieDetails.jsx",
    type: "interactive",
    level: 3,
    fileKey: "movieDetailsJsx",
    badge: "7",
  },
  {
    text: "Page404.jsx",
    type: "interactive",
    level: 3,
    fileKey: "page404Jsx",
    badge: "16",
  },
  {
    text: "Presentation.jsx",
    type: "interactive",
    level: 3,
    fileKey: "presentationJsx",
    badge: "11",
  },
  {
    text: "App.css",
    type: "interactive",
    level: 2,
    fileKey: "appCss",
    badge: "9",
  },
  {
    text: "App.jsx",
    type: "interactive",
    level: 2,
    fileKey: "appJsx",
    badge: "3",
  },
  {
    text: "index.css",
    type: "interactive",
    level: 2,
    fileKey: "indexCss",
    badge: "10",
  },
  {
    text: "main.jsx",
    type: "interactive",
    level: 2,
    fileKey: "mainJsx",
    badge: "2",
  },
  {
    text: "_oxlintrc.json",
    type: "config",
    level: 1,
    note: "reguli linter",
  },
  {
    text: ".env",
    type: "interactive",
    level: 1,
    fileKey: "envSecurity",
    badge: "12",
  },
  {
    text: ".gitignore",
    type: "interactive",
    level: 1,
    fileKey: "envSecurity",
    badge: "12",
  },
  {
    text: "index.html",
    type: "interactive",
    level: 1,
    fileKey: "indexHtml",
    badge: "1",
  },
  {
    text: "package-lock.json",
    type: "config",
    level: 1,
  },
  {
    text: "package.json",
    type: "config",
    level: 1,
    note: "dependințe & scripturi",
  },
  {
    text: "README.md",
    type: "config",
    level: 1,
    note: "documentația proiectului",
  },
  {
    text: "vite.config.js",
    type: "config",
    level: 1,
    note: "configurare bundler Vite",
  },
];

const FILES_DETAILS = {
  indexHtml: {
    number: "1",
    name: "index.html",
    folder: "Rădăcina proiectului (/index.html)",
    tag: "HTML5 ENTRY POINT • ARHITECTURĂ SPA",
    accent: "#1F3A34",
    docUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    docLabel: "Documentație Oficială MDN — HTML5 & Meta Viewport",
    summary:
      "Acesta este singurul document HTML real al întregii aplicații. Într-un site web clasic (Multi-Page Application), fiecare click pe un link trimite o cerere nouă către server pentru a descărca un alt fișier .html, ceea ce duce la reîncărcarea paginii și pierderea stării din memorie. Într-o arhitectură Single Page Application (SPA), browserul încarcă acest fișier index.html o singură dată la intrarea pe site, iar de acolo întreaga navigare, afișarea filmelor și schimbarea paginilor sunt gestionate dinamic de JavaScript prin React.",
    techNote:
      "Concepte aplicate: Standardul HTML5, structura arborescentă <html> → <head> + <body>, setarea codificării UTF-8 pentru diacritice, configurarea etichetei meta viewport pentru design responsive Mobile-First, conectarea resurselor statice din folderul public/ și încărcarea modulelor ES6 moderne (type='module').",
    code: `<!doctype html>
<html lang="ro">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CineStream - Proiect Final</title>
  </head>
  <body>
    <!-- Containerul unic în care React va injecta întreaga interfață -->
    <div id="root"></div>

    <!-- Punctul de pornire JavaScript gestionat de bundler-ul Vite -->
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,
    codeWalkthrough: [
      {
        snippet: '<!doctype html> & <html lang="ro">',
        explanation:
          "Prima linie declară browserului că acest document respectă standardul modern HTML5, evitând modul de compatibilitate vechi (Quirks Mode). Atributul lang='ro' specifică faptul că limba principală a aplicației este româna, ceea ce ajută atât motoarele de căutare (SEO), cât și tehnologiile asistive (cititoare de ecran).",
      },
      {
        snippet: '<meta charset="UTF-8" />',
        explanation:
          "Definește setul de caractere Unicode UTF-8, asigurând afișarea corectă a diacriticelor românești (ă, â, î, ș, ț) în titlurile filmelor, descrieri și meniuri.",
      },
      {
        snippet:
          '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
        explanation:
          "Aceasta este baza designului responsive Mobile-First. Instruiește browserul mobil să seteze lățimea paginii egală cu lățimea fizică a ecranului dispozitivului, permițând breakpoint-urilor (sm, md, lg) să funcționeze exact.",
      },
      {
        snippet:
          '<div id="root"></div> & <script type="module" src="/src/main.jsx"></script>',
        explanation:
          "Nodul-ancoră unic din DOM în care React montează aplicația, conectat la punctul de pornire JavaScript gestionat de bundler-ul Vite.",
      },
    ],
  },

  mainJsx: {
    number: "2",
    name: "main.jsx",
    folder: "src/main.jsx",
    tag: "ENTRY POINT • IMPORT CSS & VIRTUAL DOM",
    accent: "#365B52",
    docUrl: "https://getbootstrap.com/docs/5.3/getting-started/introduction/",
    docLabel: "Documentație Oficială Bootstrap 5 — Getting Started & CSS",
    summary:
      "Fișierul main.jsx este punctul de intrare JavaScript al aplicației și face legătura dintre DOM-ul real al browserului (#root) și ecosistemul React. Aici importăm mai întâi foaia de stiluri Bootstrap 5 (bootstrap/dist/css/bootstrap.min.css), urmată de fișierul nostru index.css pentru a suprascrie variabilele de temă cu paleta CineStream, fără a încărca scriptul JavaScript al Bootstrap care ar manipula direct DOM-ul.",
    techNote:
      "Concepte aplicate: Importul modular CSS în Vite (bootstrap.min.css urmat de index.css pentru ordinea corectă a cascadei CSS), evitarea conflictelor dintre bootstrap.bundle.min.js și Virtual DOM-ul React, manipularea DOM-ului prin document.getElementById('root') și API-ul createRoot().",
    code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';

// 1. Identificăm elementul container din index.html
const rootElement = document.getElementById('root');

// 2. Inițializăm rădăcina Virtual DOM și randăm aplicația
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
    codeWalkthrough: [
      {
        snippet:
          "import 'bootstrap/dist/css/bootstrap.min.css'; import './index.css';",
        explanation:
          "Ordinea importurilor este esențială în CSS (Cascading Style Sheets): încărcăm întâi stilurile de bază din Bootstrap 5, iar imediat după ele încărcăm index.css. Astfel, variabilele noastre (--bs-body-bg, --cs-primary) și clasele personalizate suprascriu curat valorile implicite.",
      },
      {
        snippet: "De ce importăm doar CSS-ul și nu bootstrap.js?",
        explanation:
          "Fișierul JavaScript al Bootstrap manipulează direct DOM-ul real (prin document.querySelector), ceea ce în React poate intra în conflict cu Virtual DOM-ul. Păstrăm tot sistemul vizual și de grid, iar interactivitatea (meniul mobil și ferestrele modale) este controlată 100% declarativ prin stările React (useState).",
      },
      {
        snippet:
          "createRoot(rootElement).render(<StrictMode><App /></StrictMode>)",
        explanation:
          "Creează rădăcina Virtual DOM-ului React asociată containerului #root din index.html și randează întreaga aplicație în modul de verificare StrictMode.",
      },
    ],
  },

  appJsx: {
    number: "3",
    name: "App.jsx",
    folder: "src/App.jsx",
    tag: "NUCLEUL APLICAȚIEI • ROUTER & CONTEXT API",
    accent: "#C86D51",
    docUrl: "https://react.dev/reference/react/createContext",
    docLabel: "Documentație Oficială React — Context API & useEffect",
    summary:
      "App.jsx este centrul de comandă al aplicației CineStream. El îndeplinește trei roluri majore: configurează sistemul de rutare SPA pentru toate cele 7 rute ale aplicației (inclusiv ruta dinamică /show/:id, rubrica /games și ruta wildcard * pentru Page404), gestionează starea globală a listei de favorite sincronizată cu localStorage și aplică șablonul comun PageWrapper (Navbar, conținutul principal și Footer).",
    techNote:
      "Concepte aplicate: Rutare declarativă cu createBrowserRouter și RouterProvider, rute dinamice (/show/:id) și catch-all (*), React Context API (createContext + useContext), lazy state initialization în useState, sincronizare cu localStorage prin useEffect și layout Flexbox.",
    code: `function PageWrapper({ children }) {
  const { favoritesCount } = useContext(FavoritesContext);
  const [showGuideModal, setShowGuideModal] = useState(false);

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar
        favoritesCount={favoritesCount}
        onOpenGuide={() => setShowGuideModal(true)}
      />
      <main className="flex-grow-1 container">{children}</main>
      <footer className="text-center py-3 small text-cs-muted border-top border-cs mt-5">
        Proiect Final - IT School, Aplicație de căutat filme, promoția 2026 @ Lupu Constantin - Toate drepturile rezervate
      </footer>
    </div>
  );
}

const router = createBrowserRouter([
  { path: "/", element: <Presentation />, errorElement: <NotFoundRoute /> },
  { path: "/acasa", element: <HomeRoute /> },
  { path: "/show/:id", element: <DetailsRoute /> },
  { path: "/favorites", element: <FavoritesRoute /> },
  { path: "/final", element: <FinalRoute /> },
  { path: "/games", element: <GameRoute /> },
  { path: "*", element: <NotFoundRoute /> },
]);`,
    codeWalkthrough: [
      {
        snippet: 'className="min-vh-100 d-flex flex-column"',
        explanation:
          "Folosește utilitarele Flexbox (min-vh-100, d-flex, flex-column) combinate cu clasa flex-grow-1 pe elementul <main>, astfel încât subsolul (footer) să rămână fixat în partea de jos a ecranului chiar și pe paginile cu conținut scurt.",
      },
      {
        snippet: "const FavoritesContext = createContext();",
        explanation:
          "Creează un canal global de comunicare în React (Context API) care distribuie lista de favorite, contorul favoritesCount și funcția toggleFavorite către Navbar, HomePage, MovieDetails și Favorites fără prop drilling.",
      },
      {
        snippet:
          "useState(() => localStorage.getItem('cinestream_favs')) & useEffect(..., [favorites])",
        explanation:
          "Inițializează lista de favorite din memoria locală a browserului la pornirea aplicației (inițializare leneșă) și o salvează automat de fiecare dată când utilizatorul adaugă sau elimină un film sau serial.",
      },
      {
        snippet:
          'createBrowserRouter([... { path: "/show/:id" }, { path: "*" }])',
        explanation:
          "Definește tabelul de rutare SPA: :id este un parametru dinamic pentru fiecare titlu, iar * este ruta wildcard care prinde orice URL necunoscut și afișează Page404.",
      },
    ],
  },

  navbarJsx: {
    number: "4",
    name: "Navbar.jsx",
    folder: "src/components/Navbar.jsx",
    tag: "COMPONENTĂ DE NAVIGAȚIE • RESPONSIVE & GHID TEHNIC",
    accent: "#365B52",
    docUrl: "https://reactrouter.com/",
    docLabel: "Documentație Oficială React Router — Navigație & Componente",
    summary:
      "Navbar.jsx reprezintă bara de navigație superioară a aplicației, fixată în partea de sus a ferestrei (sticky) pentru acces rapid. Componenta adaptează meniul între desktop/tabletă (d-none d-md-flex) și telefoane mobile (d-md-none), afișează insigna numerică pentru Favorite și găzduiește butonul de deschidere pentru Ghidul Tehnic.",
    techNote:
      "Concepte aplicate: Elemente semantice HTML5 (<header>, <nav>), navigare SPA fără reîncărcare prin <Link>, detectarea rutei active cu useLocation(), clase responsive (d-none, d-md-flex, d-md-none, badge rounded-pill) și control declarativ prin useState.",
    code: `export default function Navbar({ favoritesCount, onOpenGuide }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: "/", label: "1. Prezentare", icon: Presentation, activeClass: "bg-cs-primary text-white shadow-sm" },
    { to: "/acasa", label: "2. Căutare Filme", icon: Film, activeClass: "bg-cs-primary text-white shadow-sm" },
    { to: "/favorites", label: "Favorite", icon: Heart, badge: favoritesCount, activeClass: "bg-cs-primary text-white shadow-sm" },
    { to: "/final", label: "3. Final & Mulțumiri", icon: Award, activeClass: "bg-cs-accent text-white shadow-sm" },
    { to: "/games", label: "4. Games", icon: Gamepad2, activeClass: "bg-cs-dark text-white shadow-sm" },
  ];

  return (
    <header className="sticky-top bg-cs-cream-blur border-cs-bottom shadow-sm">
      <nav className="container cs-max-w-7xl py-3">
        {/* Meniu orizontal pe desktop (d-none d-md-flex) & meniu mobil (d-md-none) */}
      </nav>
    </header>
  );
}`,
    codeWalkthrough: [
      {
        snippet:
          "const location = useLocation(); const isActive = (path) => location.pathname === path;",
        explanation:
          "Hook-ul useLocation() din React Router detectează adresa URL curentă și aplică automat stilul de evidențiere pe butonul corespunzător paginii active.",
      },
      {
        snippet: "d-none d-md-flex (desktop/tabletă) & d-md-none (mobil)",
        explanation:
          "Clasele utilitare de afișare comută automat între meniul orizontal complet (de la 768px în sus) și butonul hamburger compact pentru telefoane mobile.",
      },
      {
        snippet: "badge: favoritesCount & onOpenGuide",
        explanation:
          "Primește din App.jsx numărul de titluri favorite (afișând insigna numerică doar când este mai mare ca 0) și declanșează modalul Ghidului Tehnic la click.",
      },
    ],
  },

  showCardJsx: {
    number: "5",
    name: "ShowCard.jsx",
    folder: "src/components/ShowCard.jsx",
    tag: "COMPONENTĂ REUTILIZABILĂ • CARD & PROPS",
    accent: "#365B52",
    docUrl: "https://getbootstrap.com/docs/5.3/components/card/",
    docLabel: "Documentație Oficială Bootstrap 5 — Card Component",
    summary:
      "ShowCard.jsx este unitatea vizuală fundamentală a catalogului CineStream, construită pe structura de card Flexbox (card, card-body, h-100, d-flex flex-column). Afișează posterul la proporție cinematografică (2:3), nota medie din TMDB, butonul interactiv de salvare la favorite, anul lansării, tipul producției (Film / Serial TV) și link-ul către pagina de detalii.",
    techNote:
      "Concepte aplicate: Structură Card Flexbox (card, card-body, h-100), flux unidirecțional al datelor prin props, programare defensivă cu Optional Chaining (?.) și imagini fallback, prevenirea propagării evenimentelor (e.preventDefault) și rutare dinamică (/show/:id).",
    code: `export default function ShowCard({ show, isFavorite, onToggleFavorite }) {
  const image =
    show.image?.medium ||
    "https://via.placeholder.com/210x295?text=Fara+Imagine";
  const rating = show.rating?.average || "N/A";
  const year = show.premiered ? new Date(show.premiered).getFullYear() : "N/A";

  return (
    <div className="card cs-card h-100 overflow-hidden d-flex flex-column">
      <div className="cs-poster-ratio">
        <img src={image} alt={show.name} loading="lazy" />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(show);
          }}
          className={\`cs-fav-btn \${isFavorite ? "bg-cs-accent text-white border-0" : "bg-white text-cs-dark"}\`}
        >
          <Heart />
        </button>
      </div>
      <div className="card-body p-3 d-flex flex-column flex-grow-1 justify-content-between gap-2">
        <h3 className="fw-bold text-cs-dark fs-6 mb-0 cs-line-clamp-1">{show.name}</h3>
        <Link to={\`/show/\${show.id}\`} className="btn btn-cs-outline btn-sm w-100 cs-rounded-xl mt-1">
          Vezi Detalii
        </Link>
      </div>
    </div>
  );
}`,
    codeWalkthrough: [
      {
        snippet:
          'className="card cs-card h-100 overflow-hidden d-flex flex-column"',
        explanation:
          "Clasa h-100 asigură că toate cardurile de pe același rând din grid au exact aceeași înălțime, indiferent de lungimea titlului.",
      },
      {
        snippet:
          "const image = show.image?.medium || 'https://via.placeholder.com/210x295?text=Fara+Imagine';",
        explanation:
          "Programare defensivă: operatorul Optional Chaining (?.) previne erorile atunci când un titlu nou din API nu are încă poster, afișând o imagine de rezervă.",
      },
      {
        snippet: 'loading="lazy" & e.preventDefault()',
        explanation:
          "Încarcă imaginile doar când intră în zona vizibilă a ecranului (performanță) și oprește declanșarea navigării atunci când utilizatorul apasă pe butonul inimă.",
      },
    ],
  },

  homePageJsx: {
    number: "6",
    name: "HomePage.jsx",
    folder: "src/pages/HomePage.jsx",
    tag: "CATALOG & CĂUTARE • TMDB API + GRID RESPONSIVE",
    accent: "#C86D51",
    docUrl: "https://getbootstrap.com/docs/5.3/layout/grid/",
    docLabel: "Documentație Oficială Bootstrap 5 — Grid System & Row Columns",
    summary:
      "HomePage.jsx este pagina principală de explorare a catalogului (/acasa). Se conectează la TMDB API folosind prioritar variabila VITE_TMDB_API_KEY din .env (cu cheie de rezervă fallback pentru rulare locală directă), încarcă simultan 40 de filme și seriale populare prin Promise.all(), oferă căutare în timp real și afișează rezultatele într-un grid responsive (row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3).",
    techNote:
      "Concepte aplicate: Variabile de mediu în Vite cu fallback (import.meta.env.VITE_TMDB_API_KEY || '...'), cereri HTTP asincrone paralele cu Promise.all(), Adapter Pattern (mapTmdbItem), eliminarea duplicatelor cu Map, spinner de încărcare și grid responsive row-cols-*.",
    code: `const TMDB_API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "6de5a3dd794ccaaae7f3a996ab4f0137";

function mapTmdbItem(item) {
  const isMovie = item.media_type === "movie" || (!item.name && Boolean(item.title));
  return {
    id: item.id,
    name: item.title || item.name || "Titlu indisponibil",
    image: item.poster_path ? { medium: \`\${TMDB_IMAGE_BASE}\${item.poster_path}\` } : null,
    rating: { average: item.vote_average ? Number(item.vote_average.toFixed(1)) : null },
    premiered: item.release_date || item.first_air_date || null,
    type: isMovie ? "Film" : "Serial TV",
  };
}

const [res1, res2] = await Promise.all([
  fetch(\`\${TMDB_BASE_URL}/trending/all/week?api_key=\${TMDB_API_KEY}&language=ro-RO&page=1\`),
  fetch(\`\${TMDB_BASE_URL}/trending/all/week?api_key=\${TMDB_API_KEY}&language=ro-RO&page=2\`),
]);

<div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3">
  {shows.map((show) => (
    <div key={show.id} className="col">
      <ShowCard
        show={show}
        isFavorite={favorites.some((fav) => fav.id === show.id)}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  ))}
</div>`,
    codeWalkthrough: [
      {
        snippet:
          'const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || "6de5a3dd794ccaaae7f3a996ab4f0137";',
        explanation:
          "Citește cu prioritate cheia privată din .env sau din variabilele de mediu Render, dar asigură și funcționarea imediată la rularea locală fără fișier .env.",
      },
      {
        snippet: "function mapTmdbItem(item) — Adapter Pattern",
        explanation:
          "Unifică câmpurile diferite venite din TMDB API (title vs. name, release_date vs. first_air_date) într-un format standardizat pe care componenta ShowCard îl poate afișa uniform.",
      },
      {
        snippet:
          "const [res1, res2] = await Promise.all([fetch(...page=1), fetch(...page=2)]);",
        explanation:
          "Execută două cereri HTTP simultan către TMDB API pentru a afișa până la 40 de filme și seriale populare încă de la prima deschidere a paginii.",
      },
      {
        snippet: "row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3",
        explanation:
          "Sistemul Row Columns controlează automat numărul de carduri pe rând în funcție de dispozitiv: 1 coloană pe telefoane mici, 2 pe telefoane mari (sm), 3 pe tablete (md) și 6 coloane pe monitoare desktop (lg), cu spațiere uniformă g-3.",
      },
    ],
  },

  movieDetailsJsx: {
    number: "7",
    name: "MovieDetails.jsx",
    folder: "src/pages/MovieDetails.jsx",
    tag: "RUTĂ DINAMICĂ (/show/:id) • RATIO 16x9 & API",
    accent: "#C86D51",
    docUrl: "https://getbootstrap.com/docs/5.3/helpers/ratio/",
    docLabel: "Documentație Oficială Bootstrap 5 — Aspect Ratios (ratio-16x9)",
    summary:
      "MovieDetails.jsx este pagina de prezentare detaliată a fiecărui film sau serial (/show/:id). Extrage ID-ul din URL cu useParams(), verifică automat atât endpoint-ul de seriale (/tv/:id), cât și pe cel de filme (/movie/:id), încarcă distribuția principală a actorilor, afișează trailerul oficial YouTube folosind clasa 'ratio ratio-16x9' și aplică fallback automat în engleză dacă sinopsisul în română lipsește.",
    techNote:
      "Concepte aplicate: Rutare dinamică cu useParams(), grid-ul pe 12 coloane (col-12 col-md-4 col-lg-3 pentru poster + col-12 col-md-8 col-lg-9 pentru detalii), helper-ul 'ratio ratio-16x9' pentru playerul YouTube responsive și strategii de fallback API.",
    code: `const { id } = useParams();

let currentType = "tv";
let response = await fetch(
  \`\${TMDB_BASE_URL}/tv/\${id}?api_key=\${TMDB_API_KEY}&language=ro-RO&append_to_response=credits,videos&include_video_language=ro,en,null\`
);

if (!response.ok) {
  currentType = "movie";
  response = await fetch(
    \`\${TMDB_BASE_URL}/movie/\${id}?api_key=\${TMDB_API_KEY}&language=ro-RO&append_to_response=credits,videos&include_video_language=ro,en,null\`
  );
}

{trailerKey && (
  <div className="ratio ratio-16x9 cs-rounded-2xl overflow-hidden bg-dark">
    <iframe src={\`https://www.youtube-nocookie.com/embed/\${trailerKey}\`} allowFullScreen />
  </div>
)}`,
    codeWalkthrough: [
      {
        snippet:
          "const { id } = useParams(); & append_to_response=credits,videos",
        explanation:
          "Extrage ID-ul dinamic din URL și aduce într-un singur apel JSON detaliile producției, distribuția actorilor și lista videoclipurilor oficiale.",
      },
      {
        snippet:
          "if (!response.ok) { currentType = 'movie'; response = await fetch(.../movie/${id}...); }",
        explanation:
          "Verifică întâi dacă ID-ul aparține unui serial (/tv/:id), iar dacă primește 404, reia automat cererea pe endpoint-ul de filme (/movie/:id).",
      },
      {
        snippet: 'className="ratio ratio-16x9 cs-rounded-2xl overflow-hidden"',
        explanation:
          "Păstrează automat proporția cinematografică 16:9 a trailerului YouTube pe orice dimensiune de ecran, folosind domeniul youtube-nocookie.com.",
      },
    ],
  },

  favoritesJsx: {
    number: "8",
    name: "Favorites.jsx",
    folder: "src/pages/Favorites.jsx",
    tag: "GESTIONARE FAVORITE • LOCALSTORAGE & GRID",
    accent: "#365B52",
    docUrl:
      "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
    docLabel: "Documentație Oficială MDN — Web Storage API (localStorage)",
    summary:
      "Favorites.jsx este pagina dedicată colecției personale a utilizatorului (/favorites). Citește lista salvată din starea globală sincronizată cu localStorage, tratează elegant starea goală (Empty State) și afișează titlurile salvate într-un grid responsive cu buton individual 'Elimină' sub fiecare card.",
    techNote:
      "Concepte aplicate: Randare condiționată pentru Empty State, grid responsive (row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3), chei unice key={show.id} pentru reconcilierea Virtual DOM și reutilizarea componentei ShowCard.",
    code: `{favorites.length === 0 ? (
  <div className="bg-white border-cs cs-rounded-3xl p-5 text-center shadow-sm">
    <p className="fw-bold text-cs-dark">Nu ai salvat încă niciun film sau serial</p>
    <Link to="/acasa" className="btn btn-cs-primary rounded-pill px-4 py-2">
      Explorează catalogul
    </Link>
  </div>
) : (
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3">
    {favorites.map((show) => (
      <div key={show.id} className="col d-flex flex-column gap-2">
        <ShowCard show={show} isFavorite={true} onToggleFavorite={onToggleFavorite} />
        <button onClick={() => onToggleFavorite(show)} className="btn btn-cs-danger-soft btn-sm w-100">
          Elimină
        </button>
      </div>
    ))}
  </div>
)}`,
    codeWalkthrough: [
      {
        snippet: "{favorites.length === 0 ? (...) : (...)}",
        explanation:
          "Randare condiționată: afișează un mesaj prietenos și un buton de întoarcere în catalog atunci când lista este goală.",
      },
      {
        snippet: "key={show.id} & onToggleFavorite(show)",
        explanation:
          "Permite ștergerea individuală a fiecărui film sau serial salvat, actualizând instant insigna din Navbar și memoria localStorage.",
      },
    ],
  },

  appCss: {
    number: "9",
    name: "App.css",
    folder: "src/App.css",
    tag: "ARHITECTURĂ CSS • VARIABILE & RESPONSIVE",
    accent: "#365B52",
    docUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting",
    docLabel: "Documentație Oficială MDN — CSS Nesting & @media Queries",
    summary:
      "App.css este foaia de stiluri personalizată care completează arhitectura CSS cu reguli moderne native: variabile CSS (--cs-primary, --cs-border), CSS Nesting nativ (&:hover, &:focus-visible) și Media Queries pentru adaptarea pe tablete și telefoane.",
    techNote:
      "Concepte aplicate: Variabile CSS native conectate la tema CineStream, CSS Nesting nativ fără preprocesor, accesibilitate prin :focus-visible și layout-uri Flexbox responsive.",
    code: `.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--cs-primary);
  background: rgba(54, 91, 82, 0.1);
  border: 2px solid transparent;
  transition: border-color 0.3s;

  &:hover {
    border-color: var(--cs-primary);
  }
}`,
    codeWalkthrough: [
      {
        snippet: "color: var(--cs-primary); border-color: var(--cs-primary);",
        explanation:
          "Reutilizează variabilele cromatice definite în :root din index.css pentru consistență vizuală în toată aplicația.",
      },
      {
        snippet: "@media (max-width: 1024px) { flex-direction: column; }",
        explanation:
          "Asigură trecerea fluidă de la layout orizontal pe desktop la layout vertical pe ecrane mai înguste.",
      },
    ],
  },

  indexCss: {
    number: "10",
    name: "index.css",
    folder: "src/index.css",
    tag: "TEMATIZARE CSS • VARIABILE --BS-* & DESIGN SYSTEM",
    accent: "#1F3A34",
    docUrl: "https://getbootstrap.com/docs/5.3/customize/css-variables/",
    docLabel:
      "Documentație Oficială Bootstrap 5 — CSS Variables & Customization",
    summary:
      "index.css este stratul de personalizare construit peste Bootstrap 5 (importat imediat după bootstrap.min.css în main.jsx). Aici suprascriem variabilele CSS native (--bs-body-bg, --bs-body-color, --bs-primary, --bs-border-color) cu paleta cromatică CineStream (#F7F5F0, #365B52, #C86D51, #1F3A34) și definim clasele complementare pentru postere 2:3, butoane personalizate și efectul translucid al barei de navigație.",
    techNote:
      "Arhitectură CSS modulară: 1) Utilizăm sistemul de grid (row, col-*, row-cols-*), componentele (card, badge, btn, form-control, spinner-border) și utilitarele Flexbox din Bootstrap 5; 2) Suprascriem variabilele --bs-* în :root pentru a păstra identitatea vizuală CineStream; 3) Evităm bootstrap.js pentru zero conflicte cu Virtual DOM.",
    code: `:root {
  /* Variabile paletă cromatică CineStream */
  --cs-bg: #F7F5F0;
  --cs-primary: #365B52;
  --cs-dark: #1F3A34;
  --cs-accent: #C86D51;

  /* Suprascriere variabile native Bootstrap 5 */
  --bs-body-bg: #F7F5F0;
  --bs-body-color: #1F3A34;
  --bs-primary: #365B52;
  --bs-primary-rgb: 54, 91, 82;
  --bs-border-color: #E5E0D8;
}

.cs-poster-ratio {
  position: relative;
  aspect-ratio: 2 / 3;
  background-color: var(--cs-surface-alt);
  overflow: hidden;
}`,
    codeWalkthrough: [
      {
        snippet:
          "--bs-body-bg: #F7F5F0; --bs-primary: #365B52; --bs-primary-rgb: 54, 91, 82;",
        explanation:
          "Suprascriind variabilele CSS native (--bs-*) în :root, toate componentele (spinner-border, link-uri, borduri, fundalul paginii) preiau automat paleta cromatică CineStream.",
      },
      {
        snippet: ".btn-cs-primary, .btn-cs-accent, .btn-cs-outline",
        explanation:
          "Extindem clasa de bază .btn cu variante cromatice proprii (verde salvie #365B52 și teracotă #C86D51), păstrând spațierea, alinierea și accesibilitatea butoanelor.",
      },
      {
        snippet: ".cs-poster-ratio { aspect-ratio: 2 / 3; }",
        explanation:
          "Completează utilitarele standard (ratio-16x9 sau ratio-4x3) cu proporția cinematografică 2:3 necesară posterelor de filme și seriale.",
      },
    ],
  },

  presentationJsx: {
    number: "11",
    name: "Presentation.jsx",
    folder: "src/pages/Presentation.jsx",
    tag: "ETAPA 1 • PREZENTARE INTERACTIVĂ (/)",
    accent: "#C86D51",
    docUrl: "https://react.dev/reference/react/useState",
    docLabel: "Documentație Oficială React — Hook-ul useState & Evenimente",
    summary:
      "Presentation.jsx este motorul interactiv al prezentării proiectului (ruta principală '/'). Construit cu React Hooks, oferă 9 slide-uri tematice, un Explorer complet al arborelui de fișiere (#1 – #17), ferestre modale cu explicații detaliate pe cod, controale de zoom (85%–145%) și navigație din tastatură.",
    techNote:
      "Concepte aplicate: Gestionarea stărilor multiple prin useState, ascultarea evenimentelor globale de tastatură (keydown) cu useEffect și cleanup function, navigare programatică prin useNavigate() și layout responsive.",
    code: `export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedFile, setSelectedFile] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [modalExpanded, setModalExpanded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedFile && e.key === "Escape") setSelectedFile(null);
      if (!selectedFile && e.key === "ArrowRight") nextSlide();
      if (!selectedFile && e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedFile]);
}`,
    codeWalkthrough: [
      {
        snippet:
          "const [currentSlide, setCurrentSlide] = useState(0); & const [selectedFile, setSelectedFile] = useState(null);",
        explanation:
          "Gestionează slide-ul activ (0–8) și fereastra modală de cod declarativ, păstrând controlul 100% în React.",
      },
      {
        snippet:
          "window.addEventListener('keydown', handleKeyDown); return () => window.removeEventListener(...);",
        explanation:
          "Permite navigarea între slide-uri cu săgețile stânga/dreapta și închiderea ferestrei modale cu tasta Escape, curățând listener-ul la demontare.",
      },
    ],
  },

  envSecurity: {
    number: "12",
    name: ".env & .gitignore",
    folder: "Rădăcina proiectului (/.env & /.gitignore)",
    tag: "CONFIGURARE API KEY • VARIABILE DE MEDIU & FALLBACK",
    accent: "#1F3A34",
    docUrl: "https://vite.dev/guide/env-and-mode",
    docLabel: "Documentație Oficială Vite — Env Variables & Mode (.env)",
    summary:
      "Aplicația utilizează o strategie hibridă de configurare pentru accesul la TMDB API: în producție (Render) și în dezvoltarea locală standard, cheia este citită cu prioritate din variabila de mediu VITE_TMDB_API_KEY (izolată în .env și exclusă din Git prin .gitignore). Pentru a permite însă evaluarea locală imediată (plug-and-play) atunci când proiectul este descărcat de pe GitHub fără fișier .env, codul include și o cheie publică de rezervă (fallback).",
    techNote:
      "Concepte aplicate: Variabile de mediu în Vite (prefixul obligatoriu VITE_), operatorul logic OR (||) pentru mecanism de fallback la rulare locală fără .env și reguli de ignorare în Git (.gitignore).",
    code: `# .env (folosit local și în Render Environment Variables)
VITE_TMDB_API_KEY=cheia_personala_tmdb

# Utilizare în HomePage.jsx și MovieDetails.jsx (prioritate .env + fallback):
const TMDB_API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "6de5a3dd794ccaaae7f3a996ab4f0137";`,
    codeWalkthrough: [
      {
        snippet:
          'import.meta.env.VITE_TMDB_API_KEY || "6de5a3dd794ccaaae7f3a996ab4f0137"',
        explanation:
          "Preia mai întâi cheia din mediul de rulare (.env sau Render), iar dacă fișierul .env lipsește la clonarea proiectului de pe GitHub, activează automat cheia de rezervă pentru a evita blocarea aplicației.",
      },
      {
        snippet: ".env & .env.local în .gitignore",
        explanation:
          "Păstrează structura profesională a repository-ului Git, fără a obliga evaluatorul să creeze manual fișierul .env înainte de pornirea serverului local.",
      },
    ],
  },

  finalPageJsx: {
    number: "13",
    name: "FinalPage.jsx",
    folder: "src/pages/FinalPage.jsx",
    tag: "ETAPA 3 • CONCLUZII, COMPETENȚE & MULȚUMIRI (/final)",
    accent: "#365B52",
    docUrl: "https://lucide.dev/guide/packages/lucide-react",
    docLabel: "Documentație Oficială Lucide React — Componente Iconografice",
    summary:
      "FinalPage.jsx este pagina de sinteză și încheiere a parcursului de învățare (/final). Prezintă într-un grid pe două coloane (row row-cols-1 row-cols-md-2 g-4) cele 10 competențe tehnice dobândite la curs, alături de mulțumirile pentru trainerul Cristian Barbu și echipa IT School.",
    techNote:
      "Concepte aplicate: Separarea datelor de prezentare (LEARNED_MODULES), randare dinamică cu .map(), grid responsive pe 2 coloane și navigare între etape cu <Link>.",
    code: `<div className="row row-cols-1 row-cols-md-2 g-4">
  {LEARNED_MODULES.map((item) => {
    const IconComponent = item.icon;
    return (
      <div key={item.step} className="col">
        <div className="cs-card h-100 p-4 d-flex flex-column gap-3">
          <IconComponent />
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      </div>
    );
  })}
</div>`,
    codeWalkthrough: [
      {
        snippet: "row row-cols-1 row-cols-md-2 g-4 & h-100",
        explanation:
          "Afișează etapele cursului pe 1 coloană pe telefon și 2 coloane egale pe tabletă/desktop.",
      },
    ],
  },

  gamePageJsx: {
    number: "14",
    name: "GamePage.jsx",
    folder: "src/pages/GamePage.jsx",
    tag: "ETAPA 4 • RUBRICA 4. GAMES (/games)",
    accent: "#1F3A34",
    docUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe",
    docLabel:
      "Documentație Oficială MDN — Elementul <iframe> & Izolare Context",
    summary:
      "GamePage.jsx implementează rubrica '4. Games' din bara de navigație (/games). Integrează mini-aplicația scrisă în HTML, CSS și JavaScript pur din folderul public/games/ în interiorul proiectului React, fără conflicte de stiluri sau scripturi.",
    techNote:
      "Concepte aplicate: Izolarea aplicațiilor Vanilla JS în React prin folderul static public/games/ și <iframe>, resetarea stării jocului prin atributul key={reloadKey} și dimensionare adaptivă.",
    code: `const [reloadKey, setReloadKey] = useState(0);

<iframe
  key={reloadKey}
  src="/games/index.joc.html"
  title="CineStream Games"
  className="cs-game-iframe"
/>`,
    codeWalkthrough: [
      {
        snippet: 'src="/games/index.joc.html" & key={reloadKey}',
        explanation:
          "Încarcă jocul izolat din folderul static public/games/ și îl resetează instant la apăsarea butonului Reîncarcă.",
      },
    ],
  },

  publicAssets: {
    number: "15",
    name: "public/ (CB.png, LC.jpg, favicon.svg, icons.svg)",
    folder:
      "Folderul static public/ (/CB.png, /LC.jpg, /favicon.svg, /icons.svg)",
    tag: "RESURSE STATICE • SERVIRE DIN RĂDĂCINĂ & DRAG & DROP",
    accent: "#365B52",
    docUrl: "https://vite.dev/guide/assets#the-public-directory",
    docLabel:
      "Documentație Oficială Vite — The public Directory (Static Assets)",
    summary:
      "Resursele vizuale sunt servite static direct din rădăcina folderului public/ (/CB.png, /LC.jpg, /favicon.svg, /icons.svg), evitând link-urile externe expuse la ștergere sau blocaje CORS și permițând înlocuirea fotografiilor prin Drag & Drop fără modificarea codului, cu fallback automat pe inițialele CB și LC.",
    techNote:
      "Concepte aplicate: Arhitectura static assets în Vite (public/), evitarea Link Rot și CORS, accesare în index.html înainte de pornirea React și fallback defensiv prin onError.",
    code: `<img
  src="/CB.png"
  alt="Cristian Barbu"
  onError={(e) => { e.currentTarget.style.display = "none"; }}
/>`,
    codeWalkthrough: [
      {
        snippet: "Servire din public/ + onError fallback CB / LC",
        explanation:
          "Garantează că aplicația compilează și funcționează chiar și offline, afișând inițialele stilizate dacă o fotografie lipsește.",
      },
    ],
  },

  page404Jsx: {
    number: "16",
    name: "Page404.jsx",
    folder: "src/pages/Page404.jsx",
    tag: "TRATARE ERORI RUTARE • WILDCARD ROUTE (*)",
    accent: "#C86D51",
    docUrl: "https://reactrouter.com/",
    docLabel:
      "Documentație Oficială React Router — Rută Wildcard (*) & Navigare",
    summary:
      "Page404.jsx este pagina de rezervă (Not Found) activată automat prin ruta wildcard (path: '*') din React Router ori de câte ori utilizatorul introduce o adresă URL inexistentă.",
    techNote:
      "Concepte aplicate: Rută wildcard (path: '*') în createBrowserRouter, navigare declarativă cu <Link to='/acasa'>, navigare în istoric cu navigate(-1) și tipografie display-1.",
    code: `<div className="display-1 fw-bold text-cs-primary mb-2">404</div>
<Link to="/acasa" className="btn btn-cs-primary rounded-pill px-4 py-2">
  Înapoi la Căutare Filme
</Link>`,
    codeWalkthrough: [
      {
        snippet: 'path: "*" în App.jsx & navigate(-1) în Page404.jsx',
        explanation:
          "Prinde orice URL necunoscut și oferă două opțiuni rapide de revenire: în catalogul de filme sau la pagina anterioară.",
      },
    ],
  },

  ghidTehnicJs: {
    number: "17",
    name: "ghidTehnicContent.js",
    folder: "src/data/ghidTehnicContent.js",
    tag: "ETAPA 5 • DOCUMENTAȚIE TEHNICĂ INTERACTIVĂ (GHID TEHNIC)",
    accent: "#365B52",
    docUrl: "https://react.dev/learn/thinking-in-react",
    docLabel: "Documentație Oficială React — Separarea Datelor de Interfață",
    summary:
      "ghidTehnicContent.js stochează conținutul structurat al Ghidului Tehnic (19 capitole: rezumat, stack tehnologic, arhitectură, analiză fișier cu fișier, fluxuri de date, integrare TMDB API și 40 de întrebări și răspunsuri tehnice), separat complet de logica de afișare din App.jsx și Navbar.jsx.",
    techNote:
      "Concepte aplicate: Separarea datelor de prezentare (Data-Driven UI), exportul modulelor ES6 și afișarea în fereastră modală read-only protejată.",
    code: `export const GHID_TEHNIC_DOC = {
  title: "CineStream — Ghid tehnic detaliat pentru proba practică",
  subtitle: "PROIECT FINAL · IT SCHOOL · PROMOȚIA 2026",
  chapters: [
    { id: "cap-1", title: "1. Rezumat și cifre cheie", blocks: [...] },
    { id: "cap-17", title: "17. De reținut! - Întrebări și răspunsuri tehnice", blocks: [...] },
  ],
};`,
    codeWalkthrough: [
      {
        snippet: "Separarea conținutului în src/data/ghidTehnicContent.js",
        explanation:
          "Menține componentele UI curate și permite actualizarea rapidă a documentației tehnice fără a modifica structura JSX din App.jsx sau Navbar.jsx.",
      },
      {
        snippet: "Blocuri structurate (h3, p, code, table)",
        explanation:
          "Permite randarea dinamică a tabelelor comparative, exemplelor de cod și cuprinsului interactiv cu scroll lin către fiecare capitol.",
      },
    ],
  },
};

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [modalExpanded, setModalExpanded] = useState(false);
  const navigate = useNavigate();

  const zoomIn = () => setZoomLevel((z) => Math.min(z + 15, 145));
  const zoomOut = () => setZoomLevel((z) => Math.max(z - 15, 85));
  const resetZoom = () => setZoomLevel(100);

  const InteractiveFileCard = ({ fileKey, children }) => {
    const file = FILES_DETAILS[fileKey];
    return (
      <div
        onClick={() => {
          setSelectedFile(file);
          setModalExpanded(false);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") setSelectedFile(file);
        }}
        className="cs-card cs-card-interactive h-100 p-4 d-flex flex-column justify-content-between text-start"
      >
        <div>{children}</div>
        <div className="mt-3 pt-3 border-cs-top d-flex align-items-center justify-content-between small fw-semibold text-cs-primary">
          <span className="d-inline-flex align-items-center gap-1">
            <BookOpen style={{ width: 15, height: 15 }} />
            <span>Explicații &amp; Docs Oficiale</span>
          </span>
          <Maximize2 style={{ width: 15, height: 15 }} />
        </div>
      </div>
    );
  };

  const slides = [
    {
      id: 1,
      badge: "IT SCHOOL • PROIECT FINAL FRONT-END",
      render: () => (
        <div className="text-center mx-auto cs-max-w-3xl py-2 py-sm-4">
          <div className="d-inline-flex align-items-center justify-content-center p-3 cs-rounded-2xl bg-cs-primary text-cs-cream shadow-sm mb-4">
            <Film style={{ width: 38, height: 38 }} />
          </div>

          <h1 className="display-5 fw-bold text-cs-dark mb-3">
            Proiect Final <br />
            <span className="text-cs-primary">„Aplicație de căutat filme”</span>
          </h1>

          <p className="fs-6 text-cs-muted mx-auto cs-max-w-2xl lh-lg mb-4">
            <strong>CineStream</strong> — Aplicație web Single Page Application
            (SPA) realizată în <strong>React</strong>, conectată la{" "}
            <strong>TMDB API</strong>, completată cu secțiunile{" "}
            <strong>
              Prezentare, Căutare Filme, Favorite, Final &amp; Mulțumiri, Games
              și Ghid Tehnic
            </strong>
            , pagină <strong>404</strong> și design responsive Mobile-First.
          </p>

          <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 small">
            <div className="px-4 py-2 cs-rounded-2xl bg-white border-cs shadow-sm">
              <span className="text-cs-muted">Instituție: </span>
              <strong className="text-cs-dark">IT School</strong>
            </div>
            <div className="px-4 py-2 cs-rounded-2xl bg-white border-cs shadow-sm">
              <span className="text-cs-muted">Trainer: </span>
              <strong className="text-cs-dark">Cristian Barbu</strong>
            </div>
            <div className="px-4 py-2 cs-rounded-2xl bg-white border-cs shadow-sm">
              <span className="text-cs-muted">Cursant: </span>
              <strong className="text-cs-accent">Lupu Constantin</strong>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      badge: "DESPRE TRAINER & CURSANT",
      render: () => (
        <div className="mx-auto cs-max-w-4xl">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-cs-dark fs-2 mb-1">
              Mentorat &amp; Dezvoltare
            </h2>
            <p className="text-cs-muted small mb-0">
              O colaborare între îndrumarea tehnică și pasiunea pentru
              dezvoltare web
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col">
              <div className="cs-card h-100 p-4 p-sm-5 d-flex flex-column align-items-center text-center gap-3">
                <div
                  className="position-relative rounded-circle overflow-hidden bg-cs-primary d-flex align-items-center justify-content-center shadow-sm"
                  style={{
                    width: 108,
                    height: 108,
                    border: "4px solid rgba(54, 91, 82, 0.2)",
                  }}
                >
                  <img
                    src="/CB.png"
                    alt="Cristian Barbu"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-100 h-100 object-fit-cover z-1"
                  />
                  <span className="position-absolute fs-3 fw-bold text-cs-cream">
                    CB
                  </span>
                </div>

                <div>
                  <span className="badge rounded-pill bg-cs-primary-soft text-cs-primary px-3 py-2 fw-semibold mb-2 d-inline-flex align-items-center gap-1">
                    <GraduationCap style={{ width: 15, height: 15 }} />
                    <span>Trainer IT School</span>
                  </span>
                  <h3 className="fw-bold text-cs-dark fs-4 mb-0">
                    Cristian Barbu
                  </h3>
                </div>

                <p className="small text-cs-body lh-lg mb-0">
                  Un mentor răbdător și atent la detalii, care ne-a ghidat de la
                  fundamentele dezvoltării web (HTML, CSS, Bootstrap) până la
                  arhitectura modernă în React, explicând clar legăturile dintre
                  componente și bunele practici din industrie.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="cs-card h-100 p-4 p-sm-5 d-flex flex-column align-items-center text-center gap-3">
                <div
                  className="position-relative rounded-circle overflow-hidden bg-cs-accent d-flex align-items-center justify-content-center shadow-sm"
                  style={{
                    width: 108,
                    height: 108,
                    border: "4px solid rgba(200, 109, 81, 0.25)",
                  }}
                >
                  <img
                    src="/LC.jpg"
                    alt="Lupu Constantin"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-100 h-100 object-fit-cover z-1"
                  />
                  <span className="position-absolute fs-3 fw-bold text-cs-cream">
                    LC
                  </span>
                </div>

                <div>
                  <span className="badge rounded-pill bg-cs-accent-tint text-cs-accent px-3 py-2 fw-semibold mb-2 d-inline-flex align-items-center gap-1">
                    <UserCheck style={{ width: 15, height: 15 }} />
                    <span>Cursant &amp; Autor Proiect</span>
                  </span>
                  <h3 className="fw-bold text-cs-dark fs-4 mb-0">
                    Lupu Constantin
                  </h3>
                </div>

                <p className="small text-cs-body lh-lg mb-0">
                  Sunt pasionat de <strong>Web Development</strong> și de modul
                  în care codul prinde viață pe ecran. Alături de trainerul{" "}
                  <strong>Cristian Barbu</strong> am învățat să folosesc{" "}
                  <strong>HTML</strong>, <strong>CSS</strong>,{" "}
                  <strong>JavaScript</strong>, <strong>TypeScript</strong> și{" "}
                  <strong>React</strong> pentru a construi interfețe
                  profesionale — iar <strong>CineStream</strong> este dovada
                  practică a acestor cunoștințe și a bunelor practici aplicate
                  în proiect.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      badge: "STRUCTURA INTEGRALĂ A PROIECTULUI • CLICK PE FIȘIERE",
      render: () => (
        <div className="mx-auto cs-max-w-6xl">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-cs-dark fs-2 mb-1">
              Structura Completă a Proiectului
            </h2>
            <p className="text-cs-muted small mb-0">
              Organizarea integrală pe straturi arhitecturale (click pe oricare
              fișier evidențiat din Explorer pentru explicații detaliate)
            </p>
          </div>

          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-5">
              <div className="bg-cs-dark text-cs-cream p-3 p-sm-4 cs-rounded-2xl border-cs-primary shadow">
                <div className="d-flex align-items-center justify-content-between pb-2 mb-3 border-bottom border-secondary">
                  <span className="d-inline-flex align-items-center gap-2 small fw-bold text-uppercase">
                    <FolderTree
                      style={{ width: 16, height: 16 }}
                      className="text-cs-accent"
                    />
                    <span>Explorer — Structura Proiectului</span>
                  </span>
                  <span className="small text-white-50">Click pe fișiere</span>
                </div>

                <div
                  className="overflow-y-auto pe-1 font-monospace"
                  style={{ maxHeight: "56vh", fontSize: "0.78rem" }}
                >
                  {FULL_PROJECT_TREE.map((item, idx) => {
                    const indentStyle = {
                      paddingLeft: `${(item.level || 0) * 16 + 8}px`,
                    };

                    if (item.type === "interactive") {
                      return (
                        <button
                          key={idx}
                          type="button"
                          style={indentStyle}
                          onClick={() => {
                            setSelectedFile(FILES_DETAILS[item.fileKey]);
                            setModalExpanded(false);
                          }}
                          className="cs-tree-btn mb-1"
                        >
                          <span className="text-truncate pe-2">
                            {item.text}
                          </span>
                          <span
                            className="badge rounded-pill flex-shrink-0"
                            style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                          >
                            #{item.badge} • cod
                          </span>
                        </button>
                      );
                    }

                    if (item.type === "root") {
                      return (
                        <div
                          key={idx}
                          className="fw-bold text-cs-peach pb-1 mb-1"
                        >
                          {item.text}
                        </div>
                      );
                    }

                    if (item.type === "folder") {
                      return (
                        <div
                          key={idx}
                          style={indentStyle}
                          className="d-flex align-items-center justify-content-between pe-2 py-1 text-cs-mint fw-semibold"
                        >
                          <span>{item.text}</span>
                          {item.note && (
                            <span className="font-sans text-white-50 fst-italic d-none d-sm-inline">
                              {item.note}
                            </span>
                          )}
                        </div>
                      );
                    }

                    return (
                      <div
                        key={idx}
                        style={indentStyle}
                        className={`d-flex align-items-center justify-content-between pe-2 py-1 ${
                          item.type === "muted" ? "text-white-50" : "text-light"
                        }`}
                      >
                        <span>{item.text}</span>
                        {item.note && (
                          <span className="font-sans text-white-50 fst-italic d-none d-sm-inline">
                            {item.note}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-7 d-flex flex-column gap-3">
              {!imgError && (
                <div className="cs-card p-3 text-center">
                  <img
                    src="/arhitectura.png"
                    alt="Arhitectura Proiectului CineStream"
                    onError={() => setImgError(true)}
                    className="img-fluid cs-rounded-xl"
                    style={{ maxHeight: "20vh" }}
                  />
                </div>
              )}

              <div
                onClick={() => {
                  setSelectedFile(FILES_DETAILS.publicAssets);
                  setModalExpanded(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter")
                    setSelectedFile(FILES_DETAILS.publicAssets);
                }}
                className="cs-card cs-card-interactive p-4 border-cs-primary-soft small"
              >
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h3 className="fw-bold text-cs-dark fs-6 mb-0 d-flex align-items-center gap-2">
                    <ImageIcon
                      style={{ width: 17, height: 17 }}
                      className="text-cs-primary"
                    />
                    <span>
                      1. Arhitectura Resurselor Statice (<code>public/</code>:
                      CB.png, LC.jpg, favicon.svg, icons.svg)
                    </span>
                  </h3>
                  <span className="fw-bold text-cs-primary text-decoration-underline">
                    #15 • Detalii
                  </span>
                </div>
                <p className="text-cs-body lh-lg mb-0">
                  Servirea statică directă din rădăcina folderului{" "}
                  <code>public/</code> elimină dependența de link-uri externe
                  (expuse la ștergere sau blocaje CORS), permite înlocuirea
                  imaginilor prin <strong>Drag &amp; Drop</strong> fără
                  modificarea codului și protejează aplicația la compilare
                  printr-un{" "}
                  <strong>fallback vizual pe inițialele CB / LC</strong>.
                </p>
              </div>

              <div className="cs-card p-4 small">
                <h3 className="fw-bold text-cs-dark fs-6 mb-2">
                  2. Arhitectura Modulară React &amp; Stilizare:
                </h3>
                <div className="d-flex flex-column gap-2 text-cs-body lh-lg">
                  <p className="mb-0">
                    <strong className="text-cs-primary">
                      - Bootstrap 5 CSS + Variabile Personalizate:
                    </strong>{" "}
                    Importăm <code>bootstrap.min.css</code> în{" "}
                    <code>main.jsx</code> și suprascriem variabilele{" "}
                    <code>--bs-*</code> în <code>index.css</code> pentru a
                    păstra identitatea vizuală CineStream (<code>#F7F5F0</code>,{" "}
                    <code>#365B52</code>, <code>#C86D51</code>).
                  </p>
                  <p className="mb-0">
                    <strong className="text-cs-accent">
                      - Separarea responsabilităților în <code>src/</code>:
                    </strong>{" "}
                    Componente reutilizabile (<code>Navbar.jsx</code>,{" "}
                    <code>ShowCard.jsx</code>), 7 pagini SPA (
                    <code>Presentation</code>, <code>HomePage</code>,{" "}
                    <code>MovieDetails</code>, <code>Favorites</code>,{" "}
                    <code>FinalPage</code>, <code>GamePage</code>,{" "}
                    <code>Page404</code>) și <strong>Ghidul Tehnic</strong> (
                    <code>src/data/ghidTehnicContent.js</code>).
                  </p>
                  <p className="mb-0">
                    <strong className="text-cs-dark">
                      - Izolarea secțiunii 4. Games (<code>public/games/</code>
                      ):
                    </strong>{" "}
                    Mini-aplicația scrisă în HTML, CSS și JavaScript pur rulează
                    izolat în <code>public/games/</code> și este integrată în{" "}
                    <code>/games</code> prin <code>GamePage.jsx</code>.
                  </p>
                </div>
              </div>

              <div className="cs-card p-4 border-cs-accent-soft small">
                <h3 className="fw-bold text-cs-dark fs-6 mb-1 d-flex align-items-center gap-2">
                  <KeyRound
                    style={{ width: 17, height: 17 }}
                    className="text-cs-accent"
                  />
                  <span>
                    3. Comunicare API &amp; Configurare (.env + Fallback):
                  </span>
                </h3>
                <p className="text-cs-body lh-lg mb-0">
                  Aplicația citește cu prioritate variabila{" "}
                  <code>VITE_TMDB_API_KEY</code> din <code>.env</code> / Render
                  (protejată prin <code>.gitignore</code>), dar include și o
                  cheie de rezervă (<em>fallback</em>) pentru rulare locală
                  imediată fără configurări suplimentare.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      badge: "PASUL 1 & 2 • CLICK PE CARD PENTRU EXPLICAȚII & DOCS",
      render: () => (
        <div className="mx-auto cs-max-w-4xl">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-cs-dark fs-2 mb-1">
              1. index.html &amp; 2. main.jsx
            </h2>
            <p className="text-cs-muted small mb-0">
              Legătura dintre scheletul HTML5 responsive, stilurile de bază și
              aplicația React
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col">
              <InteractiveFileCard fileKey="indexHtml">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center gap-2 text-cs-dark fw-bold">
                    <FileCode
                      style={{ width: 20, height: 20 }}
                      className="text-cs-primary"
                    />
                    <span>1. index.html (Rădăcina DOM)</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Unic document HTML al aplicației SPA, cu tag{" "}
                    <code>viewport</code> pentru design responsive și
                    containerul <code>#root</code>.
                  </p>
                  <pre className="cs-code-block">
                    {`<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>`}
                  </pre>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="mainJsx">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center gap-2 text-cs-dark fw-bold">
                    <Code2
                      style={{ width: 20, height: 20 }}
                      className="text-cs-accent"
                    />
                    <span>2. main.jsx (Entry Point React)</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Importă <code>bootstrap.min.css</code> înainte de{" "}
                    <code>index.css</code> și montează aplicația în{" "}
                    <code>#root</code>.
                  </p>
                  <pre className="cs-code-block">
                    {`import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
createRoot(document.getElementById('root')).render(<App />);`}
                  </pre>
                </div>
              </InteractiveFileCard>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 5,
      badge: "PASUL 3, 9 & 10 • App.jsx, App.css & Tematizare",
      render: () => (
        <div className="mx-auto cs-max-w-6xl">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-cs-dark fs-2 mb-1">
              3. App.jsx • 9. App.css • 10. index.css (Tematizare)
            </h2>
            <p className="text-cs-muted small mb-0">
              Rutare SPA, Context API și personalizarea variabilelor CSS ale
              temei
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4 mb-4">
            <div className="col">
              <InteractiveFileCard fileKey="appJsx">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 fw-bold text-cs-dark">
                    <Code2
                      style={{ width: 20, height: 20 }}
                      className="text-cs-accent"
                    />
                    <span>3. App.jsx (Router &amp; Context)</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Gestionează toate rutele (<code>/</code>,{" "}
                    <code>/acasa</code>, <code>/show/:id</code>,{" "}
                    <code>/favorites</code>, <code>/final</code>,{" "}
                    <code>/games</code>, <code>*</code>) și{" "}
                    <code>localStorage</code>.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="appCss">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 fw-bold text-cs-dark">
                    <Palette
                      style={{ width: 20, height: 20 }}
                      className="text-cs-primary"
                    />
                    <span>9. App.css (CSS Nesting)</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Variabile CSS native, CSS Nesting și Media Queries pentru
                    adaptare pe ecrane mici.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="indexCss">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 fw-bold text-cs-dark">
                    <Palette
                      style={{ width: 20, height: 20 }}
                      className="text-cs-dark"
                    />
                    <span>10. index.css (Design System)</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Suprascrie variabilele <code>--bs-*</code> din Bootstrap 5
                    cu paleta cromatică caldă CineStream.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>
          </div>

          <div className="cs-card p-4 border-cs-primary-soft d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
            <div className="small">
              <div className="d-inline-flex align-items-center gap-2 fw-bold text-cs-dark mb-1">
                <Sparkles
                  style={{ width: 17, height: 17 }}
                  className="text-cs-accent"
                />
                <span>
                  Integrare CSS în React: Sistemul de Grid Bootstrap 5 &amp;
                  Variabile Personalizate
                </span>
              </div>
              <p className="text-cs-body lh-lg mb-0">
                Folosim sistemul responsive <strong>Bootstrap 5</strong> (
                <code>container</code>, <code>row</code>,{" "}
                <code>row-cols-*</code>, <code>card</code>,{" "}
                <code>ratio-16x9</code>, <code>badge</code>,{" "}
                <code>spinner-border</code>), suprascriind variabilele CSS{" "}
                <code>--bs-body-bg</code> și <code>--bs-primary</code> în{" "}
                <code>index.css</code> și gestionând stările interactive direct
                prin React Hooks (fără <code>bootstrap.js</code>).
              </p>
            </div>

            <a
              href="https://getbootstrap.com/docs/5.3/getting-started/introduction/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cs-primary rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 flex-shrink-0 small"
            >
              <span>Documentație Bootstrap 5</span>
              <ExternalLink style={{ width: 15, height: 15 }} />
            </a>
          </div>
        </div>
      ),
    },
    {
      id: 6,
      badge: "PASUL 4, 5 & 14 • COMPONENTE & RUBRICA 4. GAMES",
      render: () => (
        <div className="mx-auto cs-max-w-6xl">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-cs-dark fs-2 mb-1">
              4. Navbar.jsx • 5. ShowCard.jsx • 14. GamePage.jsx
            </h2>
            <p className="text-cs-muted small mb-0">
              Navigație responsive și secțiunile Prezentare, Căutare Filme,
              Favorite, Final &amp; Mulțumiri, Games și Ghid Tehnic în aceeași
              paletă de culori
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4">
            <div className="col">
              <InteractiveFileCard fileKey="navbarJsx">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 fw-bold text-cs-dark">
                    <LayoutTemplate
                      style={{ width: 20, height: 20 }}
                      className="text-cs-primary"
                    />
                    <span>4. Navbar.jsx</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Folosește clasele responsive <code>d-none d-md-flex</code> /{" "}
                    <code>d-md-none</code> și integrează atât rubrica{" "}
                    <strong>4. Games</strong>, cât și butonul{" "}
                    <strong>5. Ghid Tehnic</strong>.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="showCardJsx">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 fw-bold text-cs-dark">
                    <Layers
                      style={{ width: 20, height: 20 }}
                      className="text-cs-accent"
                    />
                    <span>5. ShowCard.jsx</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Componentă reutilizabilă de tip card (
                    <code>card h-100</code>) în catalog și favorite, cu imagini
                    fallback și rute dinamice.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="gamePageJsx">
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 fw-bold text-cs-dark">
                    <Gamepad2
                      style={{ width: 20, height: 20 }}
                      className="text-cs-dark"
                    />
                    <span>14. GamePage.jsx (/games)</span>
                  </div>
                  <p className="small text-cs-body lh-lg mb-0">
                    Încarcă zona interactivă în aceeași paletă cromatică
                    CineStream, adaptată pentru telefon, tabletă și desktop.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 7,
      badge: "PAGINILE APLICAȚIEI & INTEGRAREA TMDB API",
      render: () => (
        <div className="mx-auto cs-max-w-6xl">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-cs-dark fs-2 mb-1">
              Integrarea TMDB API &amp; Paginile Aplicației
            </h2>
            <p className="text-cs-muted small mb-0">
              Click pe oricare card pentru detalii tehnice complete &amp;
              documentație oficială
            </p>
          </div>

          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
            <div className="col">
              <InteractiveFileCard fileKey="envSecurity">
                <div className="d-flex flex-column gap-2">
                  <span className="badge rounded-pill bg-cs-dark text-white px-3 py-2 align-self-start d-inline-flex align-items-center gap-1">
                    <ShieldCheck style={{ width: 14, height: 14 }} />
                    <span>12. .env &amp; Fallback</span>
                  </span>
                  <h3 className="fw-bold text-cs-dark fs-5 mb-0">
                    Configurare API Key
                  </h3>
                  <p className="small text-cs-body lh-lg mb-0">
                    Prioritate din <code>.env</code> (
                    <code>VITE_TMDB_API_KEY</code>), cu cheie de rezervă pentru
                    rulare locală imediată.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="homePageJsx">
                <div className="d-flex flex-column gap-2">
                  <span className="badge rounded-pill bg-cs-primary-soft text-cs-primary px-3 py-2 align-self-start">
                    6. HomePage.jsx
                  </span>
                  <h3 className="fw-bold text-cs-dark fs-5 mb-0">
                    TMDB API &amp; Căutare
                  </h3>
                  <p className="small text-cs-body lh-lg mb-0">
                    Grid responsive <code>row-cols-lg-6</code> cu 40+ filme și
                    seriale și căutare în timp real.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="movieDetailsJsx">
                <div className="d-flex flex-column gap-2">
                  <span className="badge rounded-pill bg-cs-accent-tint text-cs-accent px-3 py-2 align-self-start">
                    7. MovieDetails.jsx
                  </span>
                  <h3 className="fw-bold text-cs-dark fs-5 mb-0">
                    Detalii, Trailere &amp; Cast
                  </h3>
                  <p className="small text-cs-body lh-lg mb-0">
                    Verifică serialele (<code>/tv/</code>) și filmele (
                    <code>/movie/</code>), plus trailerul YouTube în{" "}
                    <code>ratio-16x9</code>.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>

            <div className="col">
              <InteractiveFileCard fileKey="page404Jsx">
                <div className="d-flex flex-column gap-2">
                  <span className="badge rounded-pill bg-cs-accent-tint text-cs-accent px-3 py-2 align-self-start">
                    16. Page404.jsx (*)
                  </span>
                  <h3 className="fw-bold text-cs-dark fs-5 mb-0">
                    Pagină 404 Personalizată
                  </h3>
                  <p className="small text-cs-body lh-lg mb-0">
                    Prinde orice URL greșit (ruta <code>*</code>) și oferă
                    revenire rapidă în catalog.
                  </p>
                </div>
              </InteractiveFileCard>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 8,
      badge: "PROVOCĂRI TEHNICE & SOLUȚII IMPLEMENTATE",
      render: () => (
        <div className="mx-auto cs-max-w-5xl">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-cs-dark fs-2 mb-0">
              Provocări Rezolvate &amp; Decizii de Arhitectură
            </h2>
          </div>

          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col">
              <div className="cs-card h-100 p-4 d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-2 fw-bold text-cs-accent">
                  <Wrench style={{ width: 20, height: 20 }} />
                  <span>Provocări tehnice rezolvate</span>
                </div>
                <ul className="d-flex flex-column gap-2 small text-cs-body lh-lg ps-3 mb-0">
                  <li>
                    <strong>1. Suport complet Filme + Seriale în TMDB:</strong>{" "}
                    <code>MovieDetails.jsx</code> verifică atât{" "}
                    <code>/tv/:id</code>, cât și <code>/movie/:id</code>.
                  </li>
                  <li>
                    <strong>2. Configurare API Key (.env + Fallback):</strong>{" "}
                    Prioritate pentru variabila de mediu{" "}
                    <code>VITE_TMDB_API_KEY</code> în producție, completată de
                    cheie de rezervă pentru rulare locală fără configurare.
                  </li>
                  <li>
                    <strong>3. Armonizarea stilurilor cu tema proprie:</strong>{" "}
                    Suprascrierea variabilelor <code>--bs-*</code> în{" "}
                    <code>index.css</code> păstrează paleta CineStream intactă.
                  </li>
                </ul>
              </div>
            </div>

            <div className="col">
              <div className="cs-card h-100 p-4 d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-2 fw-bold text-cs-primary">
                  <Sparkles style={{ width: 20, height: 20 }} />
                  <span>Optimizări Responsive &amp; Funcționalități</span>
                </div>
                <ul className="d-flex flex-column gap-2 small text-cs-body lh-lg ps-3 mb-0">
                  <li>
                    <strong>Adaptare Mobil &amp; Tabletă:</strong> Meniu mobil
                    dedicat, grid-uri responsive (<code>row-cols-1</code> până
                    la <code>row-cols-lg-6</code>) și ferestre modale
                    scrollabile.
                  </li>
                  <li>
                    <strong>Trailere video oficiale:</strong> Redare directă a
                    trailerelor YouTube în player <code>ratio ratio-16x9</code>.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 9,
      badge: "FUNCȚIONALITATE & DEMO LIVE",
      render: () => (
        <div className="mx-auto cs-max-w-3xl text-center py-2 py-sm-4">
          <h2 className="fw-bold text-cs-dark display-6 mb-4">
            Cum funcționează aplicația în sine
          </h2>

          <div className="row row-cols-1 row-cols-sm-2 g-4 text-start mb-4">
            <div className="col">
              <div className="cs-card h-100 p-4 d-flex flex-column gap-2">
                <div className="d-flex align-items-center gap-2 fw-bold text-cs-primary">
                  <Search style={{ width: 20, height: 20 }} />
                  <span>1. Căutare Filme &amp; Seriale (TMDB API)</span>
                </div>
                <p className="small text-cs-body lh-lg mb-0">
                  Căutare instantanee autentificată prin{" "}
                  <code>VITE_TMDB_API_KEY</code> (cu fallback local), cu afișare
                  de postere, note, trailere video și detalii complete.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="cs-card h-100 p-4 d-flex flex-column gap-2">
                <div className="d-flex align-items-center gap-2 fw-bold text-cs-accent">
                  <Heart style={{ width: 20, height: 20 }} />
                  <span>2. Favorite &amp; 4. Games</span>
                </div>
                <p className="small text-cs-body lh-lg mb-0">
                  Salvare și eliminare individuală la Favorite în{" "}
                  <code>localStorage</code>, plus acces rapid la rubrica{" "}
                  <strong>4. Games</strong> din bara de navigație.
                </p>
              </div>
            </div>
          </div>

          <div className="d-flex flex-wrap align-items-center justify-content-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/acasa")}
              className="btn btn-cs-primary btn-lg rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2 shadow"
            >
              <Play style={{ width: 20, height: 20, fill: "currentColor" }} />
              <span>Deschide CineStream</span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/games")}
              className="btn btn-cs-dark btn-lg rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2 shadow"
            >
              <Gamepad2 style={{ width: 20, height: 20 }} />
              <span>Deschide 4. Games</span>
            </button>
          </div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedFile) {
        if (e.key === "Escape") setSelectedFile(null);
        return;
      }
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedFile]);

  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <div className="min-vh-100 bg-cs-cream text-cs-dark d-flex flex-column justify-content-between p-3 p-sm-5">
      <div className="container cs-max-w-6xl d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2">
          <span
            className="small fw-bold text-uppercase text-cs-accent"
            style={{ letterSpacing: "0.08em" }}
          >
            {slides[currentSlide].badge}
          </span>
          <span className="small text-cs-muted fw-medium">
            ({currentSlide + 1} / {slides.length})
          </span>
        </div>

        <div className="d-none d-sm-flex align-items-center gap-1 bg-white px-3 py-1 rounded-pill border-cs shadow-sm">
          <button
            type="button"
            onClick={zoomOut}
            className="btn btn-link btn-sm p-1 text-cs-muted"
            title="Micșorează textul"
          >
            <ZoomOut style={{ width: 16, height: 16 }} />
          </button>
          <span
            className="small fw-bold text-cs-dark text-center"
            style={{ minWidth: "3rem" }}
          >
            {zoomLevel}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            className="btn btn-link btn-sm p-1 text-cs-muted"
            title="Mărește textul"
          >
            <ZoomIn style={{ width: 16, height: 16 }} />
          </button>
          {zoomLevel !== 100 && (
            <button
              type="button"
              onClick={resetZoom}
              className="btn btn-link btn-sm p-1 text-cs-accent"
              title="Resetează la 100%"
            >
              <RotateCcw style={{ width: 14, height: 14 }} />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate("/acasa")}
          className="btn btn-link btn-sm fw-semibold text-cs-muted p-0"
        >
          Sari direct în aplicație →
        </button>
      </div>

      <div
        style={{ zoom: `${zoomLevel}%` }}
        className="container cs-max-w-6xl my-auto py-4"
      >
        {slides[currentSlide].render()}
      </div>

      <div className="container cs-max-w-6xl">
        <div className="d-flex align-items-center justify-content-between border-cs-top pt-3 gap-2">
          <button
            type="button"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="btn btn-cs-outline rounded-pill px-3 py-2 d-inline-flex align-items-center gap-1 small"
          >
            <ChevronLeft style={{ width: 16, height: 16 }} />
            <span>Înapoi</span>
          </button>

          <div className="d-flex align-items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className="border-0 rounded-pill p-0"
                style={{
                  height: 10,
                  width: index === currentSlide ? 28 : 10,
                  backgroundColor:
                    index === currentSlide ? "#365B52" : "#DCD6CC",
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                }}
                title={`Slide ${index + 1}`}
              />
            ))}
          </div>

          {isLastSlide ? (
            <button
              type="button"
              onClick={() => navigate("/acasa")}
              className="btn btn-cs-primary rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 small shadow-sm"
            >
              <span>Intră în aplicație</span>
              <Play style={{ width: 14, height: 14, fill: "currentColor" }} />
            </button>
          ) : (
            <button
              type="button"
              onClick={nextSlide}
              className="btn btn-cs-primary rounded-pill px-4 py-2 d-inline-flex align-items-center gap-1 small shadow-sm"
            >
              <span>Înainte</span>
              <ChevronRight style={{ width: 16, height: 16 }} />
            </button>
          )}
        </div>

        <footer className="text-center small fw-medium text-cs-body pt-3">
          Proiect Final - IT School, Aplicație de căutat filme , promotia 2026 @
          Lupu Constantin - Toate drepturile rezervate
        </footer>
      </div>

      {selectedFile && (
        <div
          onClick={() => setSelectedFile(null)}
          className="cs-modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-cs-cream border-cs cs-rounded-2xl shadow-lg d-flex flex-column w-100"
            style={{
              zoom: `${zoomLevel}%`,
              maxWidth: modalExpanded ? "1152px" : "896px",
              maxHeight: modalExpanded ? "94vh" : "88vh",
            }}
          >
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-4 py-3 bg-white border-cs-bottom cs-rounded-2xl rounded-bottom-0">
              <div>
                <span
                  style={{ backgroundColor: selectedFile.accent }}
                  className="badge rounded-pill text-white fw-bold text-uppercase mb-1"
                >
                  {selectedFile.tag}
                </span>
                <h3 className="fs-5 fw-bold text-cs-dark font-monospace mb-0">
                  {selectedFile.number}. {selectedFile.name}
                </h3>
              </div>

              <div className="d-flex align-items-center gap-2">
                {selectedFile.docUrl && (
                  <a
                    href={selectedFile.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-cs-accent btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1"
                  >
                    <span>Docs Oficiale</span>
                    <ExternalLink style={{ width: 14, height: 14 }} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setModalExpanded(!modalExpanded)}
                  className="btn btn-cs-primary btn-sm rounded-pill px-3 d-none d-sm-inline-flex align-items-center gap-1"
                >
                  <Maximize2 style={{ width: 14, height: 14 }} />
                  <span>{modalExpanded ? "Normal" : "Mărește"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  className="btn btn-cs-danger-soft btn-sm rounded-circle p-2 d-inline-flex align-items-center justify-content-center"
                >
                  <X style={{ width: 16, height: 16 }} />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto d-flex flex-column gap-3 flex-grow-1">
              <div className="bg-white p-3 p-sm-4 cs-rounded-xl border-cs">
                <h4 className="small fw-bold text-uppercase text-cs-primary mb-2">
                  Rolul fișierului în arhitectură
                </h4>
                <p className="small text-cs-dark lh-lg mb-2">
                  {selectedFile.summary}
                </p>
                {selectedFile.docUrl && (
                  <a
                    href={selectedFile.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-inline-flex align-items-center gap-1 small fw-bold text-cs-primary"
                  >
                    <span>{selectedFile.docLabel}</span>
                    <ExternalLink style={{ width: 14, height: 14 }} />
                  </a>
                )}
              </div>

              <div className="bg-cs-muted p-3 p-sm-4 cs-rounded-xl border-cs-strong">
                <h4 className="small fw-bold text-uppercase text-cs-accent mb-1">
                  Concepte &amp; Componente aplicate
                </h4>
                <p className="small text-cs-dark lh-lg mb-0">
                  {selectedFile.techNote}
                </p>
              </div>

              <div>
                <h4 className="small fw-bold text-uppercase text-cs-dark d-flex align-items-center gap-1 mb-2">
                  <Terminal
                    style={{ width: 16, height: 16 }}
                    className="text-cs-primary"
                  />
                  <span>Codul sursă al fișierului</span>
                </h4>
                <pre className="cs-code-block" style={{ maxHeight: "16rem" }}>
                  {selectedFile.code}
                </pre>
              </div>

              <div className="bg-white p-3 p-sm-4 cs-rounded-xl border-cs d-flex flex-column gap-3">
                <h4 className="small fw-bold text-uppercase text-cs-primary mb-0">
                  Explicație detaliată pe cod (ce face fiecare secvență și de
                  ce)
                </h4>
                {selectedFile.codeWalkthrough.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 cs-rounded-xl bg-cs-cream border-cs d-flex flex-column gap-2"
                  >
                    <code className="align-self-start px-2 py-1 rounded bg-cs-dark text-cs-cream small font-monospace">
                      {step.snippet}
                    </code>
                    <p className="small text-cs-dark lh-lg mb-0">
                      {step.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
