# CineStream — Aplicație web de căutare și gestionare a filmelor și serialelor

Proiect Final — Curs Web Development  
Instituție: IT School (Promoția 2026)  
Autor: Lupu Constantin  
Trainer: Cristian Barbu

## 1. Descrierea generală a proiectului

CineStream este o aplicație web de tip Single Page Application (SPA) dezvoltată în React și stilizată cu **Bootstrap 5**, care permite căutarea, explorarea detaliată (inclusiv vizionarea trailerelor oficiale) și salvarea filmelor și serialelor preferate într-o listă persistentă. Datele afișate în timp real sunt preluate prin apeluri HTTP asincrone autentificate către serviciul extern **The Movie Database (TMDB REST API)** folosind propriul **API Key securizat**.

Aplicația a fost proiectată nu doar ca un produs funcțional de portofoliu, ci și ca un instrument complet de susținere a proiectului final, fiind organizată într-un flux logic împărțit în **patru etape distincte** și optimizată pentru **telefoane mobile, tablete și desktop**:

1. **Etapa 1 — Prezentarea tehnică interactivă (`/`)**  
   O prezentare integrată direct în aplicație (9 slide-uri), care expune echipa (trainer și cursant), arhitectura pe straturi a proiectului, structura completă a folderelor și fișierelor (`#1` – `#16`), precum și ferestre modale interactive cu explicații detaliate pe secvențe de cod și linkuri către documentațiile oficiale ale tehnologiilor utilizate.
2. **Etapa 2 — Aplicația CineStream (`/acasa`, `/show/:id`, `/favorites`, `*`)**  
   Aplicația propriu-zisă de catalog, căutare, trailere video, gestionare a preferințelor utilizatorului și tratarea rutelor inexistente printr-o pagină **404** personalizată, construită cu navigare instantanee fără reîncărcarea paginii.
3. **Etapa 3 — Concluzii, Competențe și Mulțumiri (`/final`)**  
   O secțiune dedicată sintezei celor 10 module și competențe tehnice dobândite pe parcursul programului de pregătire, însoțită de mulțumirile adresate trainerului și instituției.
4. **Etapa 4 — CineStream Games (`/games`)**  
   O zonă interactivă integrată în bara de navigație (`4. Games`), construită izolat în HTML, CSS și JavaScript pur (`public/games/`) și aliniată la aceeași paletă cromatică a aplicației (`#F7F5F0`, `#365B52`, `#C86D51`).

## 2. Funcționalități principale

### A. Catalog și căutare în timp real (`/acasa`)

- Încărcarea automată și paralelă (`Promise.all`) a primelor 2 pagini din TMDB (40 de filme și seriale populare ale săptămânii) la deschiderea paginii, prin intermediul hook-ului `useEffect`.
- Posibilitatea extinderii catalogului prin butonul **„Încarcă mai multe titluri”** (paginare dinamică) și eliminarea automată a duplicatelor prin structura `Map`.
- Formular de căutare interactiv (`form-control form-control-lg rounded-pill`) care interoghează dinamic endpoint-ul `/search/multi` din TMDB și actualizează rezultatele fără refresh.
- Normalizarea datelor (_Adapter Pattern_) pentru a afișa uniform atât filme (`title`, `release_date`), cât și seriale (`name`, `first_air_date`) într-un grid responsive Bootstrap 5 (`row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3`).
- Gestionarea completă a stărilor de interfață: indicator vizual de încărcare (`spinner-border`), tratarea excepțiilor de rețea (`error`) și imagini de rezervă (_fallback_) pentru titlurile fără poster.

### B. Pagina de detalii, trailere video și distribuție (`/show/:id`)

- Extragerea parametrului dinamic `:id` din URL folosind hook-ul `useParams()`.
- Suport complet pentru **seriale și filme**: aplicația verifică automat endpoint-ul `/tv/:id` și, dacă titlul este un film, comută automat pe `/movie/:id`.
- Interogarea optimizată cu `append_to_response=credits,videos` pentru a prelua într-un singur apel JSON detaliile producției, distribuția principală a actorilor și videoclipurile asociate.
- Redarea **trailerului video oficial YouTube** direct în pagină într-un player responsive Bootstrap (`ratio ratio-16x9`), însoțit de link extern către YouTube.
- Fallback lingvistic automat (`ro-RO` → `en-US`) pentru afișarea sinopsisului atunci când traducerea în română nu este disponibilă în baza de date.

### C. Sistemul de favorite persistent (`/favorites`)

- Adăugarea sau eliminarea unui titlu din lista de favorite atât din pagina principală (`ShowCard`), cât și din pagina de detalii (`MovieDetails`).
- Sincronizarea stării globale prin React Context API (`FavoritesContext`), actualizând instant insigna (`badge rounded-pill`) afișată în bara de navigație (`Navbar`).
- Persistența automată a datelor în browser prin LocalStorage API, astfel încât lista salvată să rămână intactă după închiderea sau reîncărcarea paginii.
- Posibilitatea de a elimina individual orice titlu din pagina de favorite prin butonul dedicat **„Elimină”** de sub fiecare card.

### D. Secțiunea interactivă 4. Games (`/games`)

- Integrare izolată a mini-aplicației din folderul `public/games/` (`index.joc.html`, `page2.joc.html`, `styles.joc.css`, `script.joc.js`) prin componenta `GamePage.jsx`.
- Paletă cromatică unificată cu restul proiectului CineStream, controale rapide pentru resetarea jocului (`key={reloadKey}`) și deschidere pe tot ecranul.

### E. Tratarea rutelor inexistente — Pagina 404 (`*`)

- Interceptarea automată a oricărei adrese URL necunoscute prin ruta universală _wildcard_ (`path: "*"`) în React Router (`Page404.jsx`).
- Păstrarea șablonului vizual al aplicației (`PageWrapper` cu `Navbar` și `Footer`) și oferirea a două opțiuni rapide de navigare: revenire în catalog (`/acasa` prin `<Link>`) sau întoarcere la pagina anterioară din istoricul browserului (`useNavigate()` cu `navigate(-1)`).

### F. Prezentare interactivă și design responsive (`/`)

- Design adaptat complet pentru **telefoane mobile, tablete și desktop** (meniu mobil cu clase Bootstrap `d-none d-md-flex` / `d-md-none` în `Navbar`, grid-uri adaptive de 1–6 coloane și ferestre modale scrollabile).
- Navigare între slide-uri atât prin controale vizuale, cât și din tastatură (`ArrowLeft`, `ArrowRight`, `Escape`).
- Controale de scalare a interfeței (`Zoom In`, `Zoom Out`, `Reset 100%`) și Explorer interactiv al tuturor fișierelor proiectului (`#1` – `#16`), cu linkuri directe către documentațiile oficiale.

## 3. Tehnologii, securitate și arhitectură

- **React (Hooks & Context API — [Documentație Oficială React](https://react.dev/reference/react)):** Organizarea interfeței în componente modulare și reutilizabile (`useState`, `useEffect`, `useContext`, `createContext`).
- **React Router ([Documentație Oficială React Router](https://reactrouter.com/)):** Configurarea declarativă a celor 7 rute SPA în afara componentei rădăcină, gestionarea rutelor dinamice (`/show/:id`) și a rutei _catch-all_ (`*` → `Page404`), plus navigarea prin `<Link>` și `useNavigate()`.
- **TMDB REST API & Securizare API Key (`.env` + `.gitignore`):** Cheia personală `VITE_TMDB_API_KEY` este izolată în variabile de mediu (`.env` local și Environment Variables în Render) și exclusă din repository-ul Git.
- **Bootstrap 5 & CSS3 ([Documentație Oficială Bootstrap 5](https://getbootstrap.com/docs/5.3/getting-started/introduction/)):** Stilizare bazată pe sistemul de grid responsive (`container`, `row`, `col-*`, `row-cols-*`) și componentele **Bootstrap 5** (`card`, `badge`, `btn`, `form-control`, `spinner-border`, `ratio-16x9`), completată de variabile CSS native ([MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS)). În `src/main.jsx` importăm `bootstrap.min.css` urmat de `src/index.css` pentru a suprascrie variabilele `--bs-*` (`--bs-body-bg`, `--bs-primary`, `--bs-border-color`) cu paleta CineStream (`#F7F5F0`, `#365B52`, `#C86D51`, `#1F3A34`), evitând scriptul `bootstrap.js` pentru a nu intra în conflict cu Virtual DOM-ul React.
- **Lucide React ([Documentație Oficială Lucide](https://lucide.dev/guide/packages/lucide-react)):** Librărie de pictograme vectoriale scalabile pentru elementele de navigație și acțiuni.
- **Web APIs ([MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) & [MDN LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)):** Comunicare HTTP asincronă cu `Promise.all` și stocare locală în browser pentru preferințele utilizatorului.
- **Vite ([Documentație Oficială Vite](https://vite.dev/guide/)):** Bundler modern pentru dezvoltare rapidă (HMR), gestionarea variabilelor de mediu (`import.meta.env`) și optimizarea pachetului de producție.

## 4. Structura proiectului

```text
Aplicație de căutat filme - Proiect Final (Bootstrap)/
  public/                       # Resurse statice servite direct din rădăcină
    games/                      # Resursele izolate ale secțiunii 4. Games
      index.joc.html            # Pagina principală a jocului
      page2.joc.html            # Pagina secundară a jocului
      script.joc.js             # Logica JavaScript a jocului
      styles.joc.css            # Stilizarea CSS aliniată la tema CineStream
    CB.png                      # Portret trainer (Cristian Barbu)
    LC.jpg                      # Portret cursant (Lupu Constantin)
    favicon.svg                 # Pictograma aplicației în tab-ul browserului
    icons.svg                   # Resurse vectoriale statice
  src/
    assets/                     # Resurse grafice interne ale aplicației
      hero.png
      react.svg
      vite.svg
    components/                 # Componente UI reutilizabile
      Navbar.jsx                # Bara de navigație responsive Bootstrap 5 (desktop + meniu mobil)
      ShowCard.jsx              # Cardul individual Bootstrap pentru afișarea unui film/serial
    pages/                      # Paginile corespunzătoare rutelor aplicației
      Presentation.jsx          # Etapa 1: Prezentarea interactivă a proiectului (/)
      HomePage.jsx              # Etapa 2: Catalogul și căutarea TMDB (/acasa)
      MovieDetails.jsx          # Detalii film/serial, trailer YouTube & cast (/show/:id)
      Favorites.jsx             # Lista persistentă de favorite (/favorites)
      FinalPage.jsx             # Etapa 3: Competențe dobândite și mulțumiri (/final)
      GamePage.jsx              # Etapa 4: Rubrica interactivă 4. Games (/games)
      Page404.jsx               # Pagina 404 pentru adrese URL inexistente (*)
    App.jsx                     # Definirea routerului, FavoritesContext și PageWrapper
    App.css                     # Stiluri CSS personalizate și CSS Nesting
    index.css                   # Paleta CineStream și suprascrierea variabilelor Bootstrap (--bs-*)
    main.jsx                    # Punctul de intrare React, importul Bootstrap CSS & montarea (#root)
  .env                          # Variabile de mediu locale (VITE_TMDB_API_KEY)
  .gitignore                    # Exclude node_modules și dist din Git
  index.html                    # Documentul HTML5 unic al aplicației SPA
  package.json                  # Dependințele proiectului (React, Router, Bootstrap 5)
  vite.config.js                # Configurare Vite
  README.md                     # Documentația tehnică a proiectului
```

## 5. Instalare și rulare locală

Pentru a rula proiectul pe un mediu local de dezvoltare, sunt necesare **Node.js** și **npm** instalate pe sistem.

1. **Descarcă proiectul de pe GitHub:**
   Apasă **Code → Download ZIP** și dezarhivează arhiva pe calculator (sau rulează `git clone [https://github.com/ConstantinLupu/CineStream.git](https://github.com/ConstantinLupu/CineStream.git)`).

2. **Deschide folderul în VS Code, pornește Terminalul și rulează pe rând:**

```bash
cd "Aplicație de căutat filme - Proiect Final (Bootstrap)"
npm install
npm run dev
```

_(Notă: dacă ai folosit `git clone`, rulează `cd CineStream` în locul primei linii.)_

3. **Accesarea aplicației în browser:**
   Deschide adresa afișată în terminal (implicit `http://localhost:5173/`).

4. **Configurarea cheii API în fișierul `.env` din rădăcina proiectului (opțional — fișierul `.env` este deja inclus):**

```env
VITE_TMDB_API_KEY=cheia_ta_api
```

5. **Generarea versiunii optimizate pentru producție (opțional):**

```bash
npm run build
```

## 6. Mulțumiri

Mulțumiri speciale trainerului **Cristian Barbu** și echipei **IT School** pentru structura clară a programului, îndrumarea constantă și sprijinul oferit pe tot parcursul cursului de Web Development.

Proiect Final - IT School, Aplicație de căutat filme, promoția 2026 © Lupu Constantin - Toate drepturile rezervate
