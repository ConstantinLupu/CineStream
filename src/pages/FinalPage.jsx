import React from "react";
// importam componenta Link din react-router-dom pentru a naviga intre etapele aplicatiei fara refresh
import { Link } from "react-router-dom";
// importam iconitele vectoriale din lucide-react folosite in cardurile de competente
import {
  Award,
  Globe,
  Palette,
  Layout,
  Code2,
  Cpu,
  Layers,
  Database,
  ShieldCheck,
  Rocket,
  Sparkles,
  Film,
  Gamepad2,
  Presentation,
} from "lucide-react";

// array de obiecte care stocheaza datele celor 10 module parcurse; va fi parcurs cu .map() in JSX
const LEARNED_MODULES = [
  {
    step: "01",
    title: "Fundamentul Web-ului",
    icon: Globe,
    accent: "#365B52",
    description:
      "Am înțeles cum funcționează internetul și relația dintre browser și server. Construiesc pagini folosind HTML5 semantic, aplic principii de responsive design și structurez corect o aplicație web modernă.",
  },
  {
    step: "02",
    title: "CSS modern & framework-uri (Bootstrap 5)",
    icon: Palette,
    accent: "#C86D51",
    description:
      "Lucrez cu Flexbox, Grid, variabile CSS și framework-ul Bootstrap 5 pentru a construi interfețe curate, consistente, mobile-first și ușor de întreținut.",
  },
  {
    step: "03",
    title: "JavaScript ES6+ & Manipularea DOM",
    icon: Code2,
    accent: "#1F3A34",
    description:
      "Stăpânesc sintaxa modernă ES6+ (destructuring, spread operator, arrow functions, array methods .map/.filter/.some) și interacțiunea dinamică cu evenimentele din browser.",
  },
  {
    step: "04",
    title: "Programare Asincronă & REST API",
    icon: Database,
    accent: "#365B52",
    description:
      "Integrez surse reale de date folosind Fetch API, async/await și Promise.all(), gestionând corect stările de încărcare, erorile de rețea și normalizarea răspunsurilor JSON.",
  },
  {
    step: "05",
    title: "Arhitectură React & Componente",
    icon: Layers,
    accent: "#C86D51",
    description:
      "Gândesc aplicația modular, împărțind interfața în componente reutilizabile (Navbar, ShowCard) și pagini dedicate, cu flux clar al datelor prin props și Context API.",
  },
  {
    step: "06",
    title: "React Hooks & Persistența Datelor",
    icon: Cpu,
    accent: "#1F3A34",
    description:
      "Folosesc useState, useEffect, useContext și hook-uri de rutare pentru a sincroniza starea aplicației cu memoria locală a browserului (localStorage).",
  },
  {
    step: "07",
    title: "Single Page Application (React Router)",
    icon: Layout,
    accent: "#365B52",
    description:
      "Configurez navigare instantanee fără reîncărcarea paginii, rute dinamice (/show/:id), rute dedicate (/games) și tratarea adreselor inexistente prin ruta wildcard (*).",
  },
  {
    step: "08",
    title: "Securitate Front-End & Git / GitHub",
    icon: ShieldCheck,
    accent: "#C86D51",
    description:
      "Protejez cheile API sensibile folosind variabile de mediu (.env și import.meta.env) excluse din controlul versiunilor prin .gitignore.",
  },
  {
    step: "09",
    title: "Build & Deployment în Producție",
    icon: Rocket,
    accent: "#1F3A34",
    description:
      "Folosesc bundler-ul Vite pentru dezvoltare rapidă (HMR) și optimizarea fișierelor finale pentru publicare live pe platforme cloud precum Render.",
  },
  {
    step: "10",
    title: "Proiect Final Individual Integrat",
    icon: Sparkles,
    accent: "#365B52",
    description:
      "Am reunit toate aceste competențe într-o aplicație completă — CineStream — cu prezentare interactivă, catalog live TMDB, favorite persistente și zona 4. Games.",
  },
];

// exportam pagina FinalPage pentru a fi importata in App.jsx si randata ca element-copil in PageWrapper pe ruta "/final"
export default function FinalPage() {
  return (
    <div className="d-flex flex-column gap-4 py-2">
      {/* Antet Sectiune */}
      <div className="text-center mx-auto cs-max-w-3xl">
        <span className="badge rounded-pill bg-cs-accent-tint text-cs-accent px-3 py-2 fw-bold mb-3">
          ETAPA 3 • CONCLUZII, COMPETENȚE &amp; MULȚUMIRI
        </span>
        <h1 className="fw-bold text-cs-dark display-6 mb-3">
          Ce am învățat la cursul de{" "}
          <span className="text-cs-accent">Web Development</span>
        </h1>
        <p className="text-cs-muted mb-0">
          De la prima sesiune până la absolvire, fiecare etapă a acestui program
          mi-a oferit fundația tehnică și încrederea necesară pentru a construi
          aplicații web moderne de la zero.
        </p>
      </div>

      {/* Card Multumiri Trainer */}
      <div className="cs-card cs-rounded-3xl p-4 p-sm-5 border-cs-primary-soft mx-auto cs-max-w-4xl w-100">
        <div className="d-flex flex-column flex-sm-row align-items-center gap-4 text-center text-sm-start">
          <div
            className="position-relative rounded-circle overflow-hidden bg-cs-primary d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm"
            style={{
              width: 96,
              height: 96,
              border: "4px solid rgba(54, 91, 82, 0.2)",
            }}
          >
            {/* Incarcam imaginea statica /CB.png din folderul public/, cu fallback pe initialele CB daca nu este gasita */}
            <img
              src="/CB.png"
              alt="Cristian Barbu"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="w-100 h-100 object-fit-cover z-1"
            />
            <span className="position-absolute fs-4 fw-bold text-cs-cream">
              CB
            </span>
          </div>

          <div className="d-flex flex-column gap-2">
            <div className="d-inline-flex align-items-center justify-content-center justify-content-sm-start gap-2 text-cs-accent fw-bold small text-uppercase">
              <Award style={{ width: 16, height: 16 }} />
              <span>Mulțumiri Speciale</span>
            </div>
            <h2 className="fw-bold text-cs-dark fs-4 mb-0">
              Trainer Cristian Barbu • IT School
            </h2>
            <p className="text-cs-body small lh-lg mb-0">
              Mulțumesc trainerului <strong>Cristian Barbu</strong> și echipei{" "}
              <strong>IT School</strong> pentru răbdare, claritatea
              explicațiilor și modul practic în care ne-au ghidat pas cu pas —
              de la primele linii de HTML și CSS până la arhitectura modernă în
              React, Next.js și lucrul eficient cu AI-ul în dezvoltarea web.
            </p>
          </div>
        </div>
      </div>

      {/* Subtitlu Competente */}
      <div className="text-center pt-2">
        <span className="small fw-bold text-cs-primary text-uppercase">
          Parcursul complet al cursului
        </span>
        <h2 className="fw-bold text-cs-dark fs-3 mt-1">
          Competențele dobândite de la prima sesiune până la absolvire
        </h2>
      </div>

      {/* Parcurgem lista LEARNED_MODULES cu .map() si randam fiecare etapa intr-un grid Bootstrap pe 2 coloane */}
      <div className="row row-cols-1 row-cols-md-2 g-4">
        {LEARNED_MODULES.map((item) => {
          // salvam referinta componentei de iconita intr-o variabila cu majuscula pentru a o randa ca tag JSX
          const IconComponent = item.icon;
          return (
            <div key={item.step} className="col">
              <div className="cs-card h-100 p-4 d-flex flex-column gap-3">
                <div className="d-flex align-items-center justify-content-between">
                  <span
                    className="d-inline-flex align-items-center justify-content-center cs-rounded-xl p-2"
                    style={{
                      backgroundColor: `${item.accent}15`,
                      color: item.accent,
                    }}
                  >
                    <IconComponent style={{ width: 22, height: 22 }} />
                  </span>

                  <span
                    className="badge rounded-pill px-3 py-2 fw-bold"
                    style={{
                      backgroundColor: `${item.accent}15`,
                      color: item.accent,
                    }}
                  >
                    ETAPA {item.step}
                  </span>
                </div>

                <h3 className="fw-bold text-cs-dark fs-5 mb-0">{item.title}</h3>
                <p className="text-cs-body small lh-lg mb-0">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Butoane Link pentru navigare rapida intre rutele aplicatiei ("/", "/acasa", "/games") */}
      <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 pt-2">
        <Link
          to="/"
          className="btn btn-cs-outline rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
        >
          <Presentation style={{ width: 16, height: 16 }} />
          <span>1. Prezentare</span>
        </Link>

        <Link
          to="/acasa"
          className="btn btn-cs-primary rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
        >
          <Film style={{ width: 16, height: 16 }} />
          <span>2. Căutare Filme</span>
        </Link>

        <Link
          to="/games"
          className="btn btn-cs-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
        >
          <Gamepad2 style={{ width: 16, height: 16 }} />
          <span>4. Games</span>
        </Link>
      </div>
    </div>
  );
}
