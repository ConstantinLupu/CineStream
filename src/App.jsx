import React, { createContext, useContext, useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { BookOpen, X } from "lucide-react";

import Navbar from "./components/Navbar.jsx";
import Presentation from "./pages/Presentation.jsx";
import HomePage from "./pages/HomePage.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import Favorites from "./pages/Favorites.jsx";
import FinalPage from "./pages/FinalPage.jsx";
import GamePage from "./pages/GamePage.jsx";
import Page404 from "./pages/Page404.jsx";
import { GHID_TEHNIC_DOC } from "./data/ghidTehnicContent.js";

// Context global pentru lista de favorite (evită prop drilling)
export const FavoritesContext = createContext();

// Șablon comun: Navbar sus, conținut în <main>, Footer jos + Modal Ghid Tehnic
function PageWrapper({ children }) {
  const { favoritesCount } = useContext(FavoritesContext);
  const [showGuideModal, setShowGuideModal] = useState(false);

  const scrollToChapter = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar
        favoritesCount={favoritesCount}
        onOpenGuide={() => setShowGuideModal(true)}
      />

      <main className="flex-grow-1 container">{children}</main>

      <footer className="text-center py-3 small text-cs-muted border-top border-cs mt-5">
        Proiect Final - IT School, Aplicație de căutat filme, promoția 2026 @
        Lupu Constantin - Toate drepturile rezervate
      </footer>

      {showGuideModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-2 p-sm-4"
          style={{ backgroundColor: "rgba(31, 58, 52, 0.75)", zIndex: 1055 }}
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="bg-white cs-rounded-3xl shadow-lg w-100 d-flex flex-column border border-cs"
            style={{
              maxWidth: "920px",
              maxHeight: "90vh",
              userSelect: "none",
              WebkitUserSelect: "none",
            }}
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            <div className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom border-cs bg-cs-light rounded-top-4">
              <div className="d-flex align-items-center gap-2">
                <BookOpen
                  style={{ width: 19, height: 19 }}
                  className="text-cs-primary"
                />
                <span className="fw-bold text-cs-dark">Ghid tehnic</span>
                <span className="badge rounded-pill bg-cs-primary text-white ms-1">
                  Doar vizualizare
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="btn btn-sm btn-cs-outline rounded-circle p-2"
                aria-label="Închide"
              >
                <X style={{ width: 16, height: 16 }} />
              </button>
            </div>

            <div className="p-4 p-md-5 overflow-y-auto">
              <div className="pb-4 mb-4 border-bottom border-cs">
                <h2 className="fw-bold text-cs-dark mb-2">
                  {GHID_TEHNIC_DOC.title}
                </h2>
                <p className="fw-semibold text-cs-accent small mb-2">
                  {GHID_TEHNIC_DOC.subtitle}
                </p>
                <p className="fw-medium text-cs-dark mb-1">
                  {GHID_TEHNIC_DOC.description}
                </p>
                <p className="fst-italic text-cs-muted small mb-3">
                  {GHID_TEHNIC_DOC.tagline}
                </p>
                <ul className="small text-cs-dark mb-0 ps-3">
                  {GHID_TEHNIC_DOC.meta.map((item, i) => (
                    <li key={i} className="mb-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 p-md-4 rounded-4 bg-cs-light border border-cs mb-5">
                <h4 className="fw-bold text-cs-dark mb-3">Cuprins</h4>
                <div className="d-flex flex-column gap-1">
                  {GHID_TEHNIC_DOC.chapters.map((chap) => (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => scrollToChapter(chap.id)}
                      className="btn btn-link text-start p-0 text-decoration-none text-cs-primary fw-medium small"
                    >
                      {chap.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="d-flex flex-column gap-5">
                {GHID_TEHNIC_DOC.chapters.map((chap) => (
                  <section key={chap.id} id={chap.id}>
                    <h4 className="fw-bold text-cs-dark pb-2 mb-3 border-bottom border-cs">
                      {chap.title}
                    </h4>

                    <div className="d-flex flex-column gap-3">
                      {chap.blocks.map((block, bIdx) => {
                        if (block.type === "h3") {
                          return (
                            <h6
                              key={bIdx}
                              className="fw-bold text-cs-primary mt-2 mb-0"
                            >
                              {block.text}
                            </h6>
                          );
                        }

                        if (block.type === "code") {
                          return (
                            <pre
                              key={bIdx}
                              className="p-3 rounded-3 bg-dark text-light small mb-0 overflow-x-auto"
                              style={{ fontSize: "0.82rem" }}
                            >
                              <code>{block.text}</code>
                            </pre>
                          );
                        }

                        if (block.type === "table") {
                          return (
                            <div key={bIdx} className="table-responsive">
                              <table className="table table-bordered table-sm align-middle small mb-0">
                                <thead className="table-light">
                                  <tr>
                                    {block.headers.map((h, hIdx) => (
                                      <th
                                        key={hIdx}
                                        className="text-cs-dark fw-semibold"
                                      >
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {block.rows.map((row, rIdx) => (
                                    <tr key={rIdx}>
                                      {row.map((cell, cIdx) => (
                                        <td key={cIdx} className="text-cs-dark">
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );
                        }

                        return (
                          <p
                            key={bIdx}
                            className="small text-cs-dark mb-0"
                            style={{ whiteSpace: "pre-line", lineHeight: 1.65 }}
                          >
                            {block.text}
                          </p>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Conectarea fiecărei pagini la FavoritesContext și PageWrapper
function HomeRoute() {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  return (
    <PageWrapper>
      <HomePage favorites={favorites} onToggleFavorite={toggleFavorite} />
    </PageWrapper>
  );
}

function DetailsRoute() {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  return (
    <PageWrapper>
      <MovieDetails favorites={favorites} onToggleFavorite={toggleFavorite} />
    </PageWrapper>
  );
}

function FavoritesRoute() {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  return (
    <PageWrapper>
      <Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />
    </PageWrapper>
  );
}

function FinalRoute() {
  return (
    <PageWrapper>
      <FinalPage />
    </PageWrapper>
  );
}

function GameRoute() {
  return (
    <PageWrapper>
      <GamePage />
    </PageWrapper>
  );
}

function NotFoundRoute() {
  return (
    <PageWrapper>
      <Page404 />
    </PageWrapper>
  );
}

// Configurarea tuturor rutelor SPA (inclusiv ruta dinamică :id și wildcard *)
const router = createBrowserRouter([
  { path: "/", element: <Presentation />, errorElement: <NotFoundRoute /> },
  { path: "/acasa", element: <HomeRoute /> },
  { path: "/show/:id", element: <DetailsRoute /> },
  { path: "/favorites", element: <FavoritesRoute /> },
  { path: "/final", element: <FinalRoute /> },
  { path: "/games", element: <GameRoute /> },
  { path: "*", element: <NotFoundRoute /> },
]);

// Componenta principală: gestionează lista de favorite și o sincronizează cu localStorage
export default function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("cinestream_favs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cinestream_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (show) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === show.id);
      if (exists) {
        return prev.filter((item) => item.id !== show.id);
      }
      return [...prev, show];
    });
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesCount: favorites.length,
        toggleFavorite,
      }}
    >
      <RouterProvider router={router} />
    </FavoritesContext.Provider>
  );
}
