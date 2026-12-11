// importam React si hook-urile useState (pentru lista de filme, textul cautat, incarcare, erori si pagina curenta) si useEffect (pentru apelul API initial)
import React, { useState, useEffect } from "react";
// importam iconitele vectoriale din lucide-react
import { Search, Sparkles, Film, AlertCircle, PlusCircle } from "lucide-react";
// importam componenta-copil reutilizabila ShowCard care afiseaza fiecare film sau serial in grid
import ShowCard from "../components/ShowCard";

// preluam cheia personala TMDB API din fisierul .env (sau folosim cheia de rezerva pentru rulare locala fara .env)
const TMDB_API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "6de5a3dd794ccaaae7f3a996ab4f0137";
// URL-ul de baza al serviciului extern TMDB API v3
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
// URL-ul de baza pentru imaginile/posterele filmelor din TMDB
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

// functie adaptor (Adapter Pattern) care transforma obiectul brut JSON primit din TMDB
// intr-un format unitar asteptat de componenta-copil ShowCard (indiferent daca este film sau serial)
function mapTmdbItem(item) {
  return {
    id: item.id,
    // TMDB foloseste "title" pentru filme si "name" pentru seriale
    name: item.title || item.name || "Titlu indisponibil",
    // tipul productiei pentru eticheta de pe card
    type:
      item.media_type === "tv" || item.first_air_date ? "Serial TV" : "Film",
    // construim URL-ul complet al posterului sau null daca nu exista imagine
    image: item.poster_path
      ? { medium: `${TMDB_IMAGE_BASE}${item.poster_path}` }
      : null,
    // rotunjim nota medie la o singura zecimala (ex: 7.8)
    rating: {
      average: item.vote_average ? item.vote_average.toFixed(1) : null,
    },
    // TMDB foloseste "release_date" pentru filme si "first_air_date" pentru seriale
    premiered: item.release_date || item.first_air_date || null,
  };
}

// functie utilitara care elimina eventualele duplicate dupa id folosind structura JavaScript Map
function deduplicateShows(list) {
  return Array.from(new Map(list.map((item) => [item.id, item])).values());
}

// exportam pagina HomePage (componenta-parinte pentru ShowCard) primind props-urile favorites si onToggleFavorite din App.jsx
export default function HomePage({ favorites = [], onToggleFavorite }) {
  // stari locale pentru lista de titluri afisate, textul din bara de cautare si interogarea activa
  const [shows, setShows] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  // stari pentru feedback vizual (spinner de incarcare, buton incarcare pagina urmatoare, mesaje de eroare)
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  // stare pentru paginarea dinamica (incepem de la pagina 2 deoarece la pornire incarcam paginile 1 si 2 simultan)
  const [page, setPage] = useState(2);
  const [hasMore, setHasMore] = useState(true);

  // functie asincrona care incarca primele 40 de filme si seriale populare din TMDB API folosind Promise.all()
  const fetchPopularShows = async () => {
    if (!TMDB_API_KEY) {
      setError(
        "Lipsește cheia VITE_TMDB_API_KEY. Verifică configurarea aplicației.",
      );
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      // executam doua cereri HTTP in paralel (pagina 1 si pagina 2) pentru a afisa 40 de titluri din prima
      const [res1, res2] = await Promise.all([
        fetch(
          `${TMDB_BASE_URL}/trending/all/week?api_key=${TMDB_API_KEY}&language=ro-RO&page=1`,
        ),
        fetch(
          `${TMDB_BASE_URL}/trending/all/week?api_key=${TMDB_API_KEY}&language=ro-RO&page=2`,
        ),
      ]);

      // verificam daca serverul TMDB a raspuns cu succes (status 200 OK)
      if (!res1.ok || !res2.ok) {
        throw new Error(
          "Nu s-au putut prelua titlurile populare din TMDB API.",
        );
      }

      const [data1, data2] = await Promise.all([res1.json(), res2.json()]);

      // pastram doar filmele (movie) si serialele (tv), excluzand persoanele (person)
      const combined = [...(data1.results || []), ...(data2.results || [])]
        .filter(
          (item) => item.media_type === "movie" || item.media_type === "tv",
        )
        .map(mapTmdbItem);

      setShows(deduplicateShows(combined));
      setPage(2);
      setHasMore((data2.page || 2) < (data2.total_pages || 1));
    } catch (err) {
      setError(err.message || "A apărut o eroare la conectarea cu TMDB API.");
    } finally {
      setLoading(false);
    }
  };

  // functie asincrona care cauta filme si seriale in timp real pe endpoint-ul /search/multi
  const fetchSearchResults = async (query, pageNumber = 1, append = false) => {
    if (!TMDB_API_KEY) return;

    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError("");

      const response = await fetch(
        `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&language=ro-RO&query=${encodeURIComponent(
          query,
        )}&page=${pageNumber}`,
      );

      if (!response.ok) {
        throw new Error("Eroare la căutarea în baza de date TMDB.");
      }

      const data = await response.json();
      const mapped = (data.results || [])
        .filter(
          (item) => item.media_type === "movie" || item.media_type === "tv",
        )
        .map(mapTmdbItem);

      setShows((prev) =>
        append
          ? deduplicateShows([...prev, ...mapped])
          : deduplicateShows(mapped),
      );
      setPage(pageNumber);
      setHasMore(pageNumber < (data.total_pages || 1));
    } catch (err) {
      setError(err.message || "Nu s-a putut finaliza căutarea.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // useEffect ruleaza o singura data la montarea paginii HomePage in DOM pentru a incarca catalogul initial
  useEffect(() => {
    fetchPopularShows();
  }, []);

  // handler pentru trimiterea formularului de cautare
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    setActiveQuery(trimmed);

    // daca utilizatorul a golit caseta de cautare, revenim la lista initiala de titluri populare
    if (!trimmed) {
      fetchPopularShows();
      return;
    }

    fetchSearchResults(trimmed, 1, false);
  };

  // handler pentru butonul "Incarca mai multe titluri" (paginare dinamica)
  const handleLoadMore = async () => {
    const nextPage = page + 1;

    if (activeQuery) {
      await fetchSearchResults(activeQuery, nextPage, true);
      return;
    }

    try {
      setLoadingMore(true);
      const response = await fetch(
        `${TMDB_BASE_URL}/trending/all/week?api_key=${TMDB_API_KEY}&language=ro-RO&page=${nextPage}`,
      );

      if (!response.ok) {
        throw new Error("Nu s-au putut încărca titluri suplimentare.");
      }

      const data = await response.json();
      const mapped = (data.results || [])
        .filter(
          (item) => item.media_type === "movie" || item.media_type === "tv",
        )
        .map(mapTmdbItem);

      setShows((prev) => deduplicateShows([...prev, ...mapped]));
      setPage(nextPage);
      setHasMore(nextPage < (data.total_pages || 1));
    } catch (err) {
      setError(err.message || "Eroare la încărcarea paginii următoare.");
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* Sectiune Hero & Formular de Cautare */}
      <section className="cs-card cs-rounded-3xl p-4 p-sm-5 text-center">
        <div className="mx-auto cs-max-w-3xl">
          <div
            className="d-inline-flex align-items-center gap-2 text-cs-accent fw-bold small text-uppercase mb-2"
            style={{ letterSpacing: "0.08em" }}
          >
            <Sparkles style={{ width: 15, height: 15 }} />
            <span>CATALOGUL TĂU DE DIVERTISMENT • TMDB API</span>
          </div>

          <h1 className="fw-bold text-cs-dark display-6 mb-3">
            Descoperă Seriale și Filme Favorite
          </h1>

          <p className="text-cs-muted mb-4 mx-auto cs-max-w-2xl">
            Caută prin mii de filme și seriale, salvează titlurile preferate și
            consultă datele în timp real preluate prin TMDB API.
          </p>

          {/* Formular de cautare */}
          <form
            onSubmit={handleSearchSubmit}
            className="d-flex flex-column flex-sm-row align-items-stretch justify-content-center gap-2 mx-auto cs-max-w-2xl"
          >
            <div className="position-relative flex-grow-1">
              <Search
                style={{
                  width: 18,
                  height: 18,
                  left: 18,
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
                className="position-absolute text-cs-muted"
              />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Caută un film sau serial (ex: Inception, Breaking Bad)..."
                className="form-control form-control-lg rounded-pill ps-5 pe-4 border-cs shadow-sm fs-6"
              />
            </div>

            <button
              type="submit"
              className="btn btn-cs-primary btn-lg rounded-pill px-4 fs-6 fw-semibold shadow-sm"
            >
              Caută
            </button>
          </form>
        </div>
      </section>

      {/* Bara de titlu a sectiunii de rezultate + contorul de titluri afisate */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-1">
        <h2 className="fw-bold text-cs-dark fs-5 mb-0 d-flex align-items-center gap-2">
          <Film style={{ width: 19, height: 19 }} className="text-cs-primary" />
          <span>
            {activeQuery
              ? `Rezultate pentru „${activeQuery}”`
              : "Filme & Seriale Populare"}
          </span>
        </h2>

        {!loading && shows.length > 0 && (
          <span className="small text-cs-muted fw-medium">
            Afișate: {shows.length} titluri
          </span>
        )}
      </div>

      {/* Afisare mesaj de eroare daca apelul API esueaza */}
      {error && (
        <div
          className="alert alert-danger d-flex align-items-center gap-2 cs-rounded-2xl mb-0"
          role="alert"
        >
          <AlertCircle style={{ width: 18, height: 18 }} />
          <span>{error}</span>
        </div>
      )}

      {/* Stare de incarcare initiala */}
      {loading ? (
        <div className="text-center py-5">
          <div
            className="spinner-border text-cs-primary mb-3"
            role="status"
            style={{ width: "2.5rem", height: "2.5rem" }}
          >
            <span className="visually-hidden">Se încarcă...</span>
          </div>
          <p className="text-cs-muted small mb-0">
            Se încarcă filmele și serialele din TMDB API...
          </p>
        </div>
      ) : shows.length === 0 ? (
        /* Stare goala daca nu s-au gasit rezultate pentru cautarea introdusa */
        <div className="cs-card cs-rounded-2xl p-5 text-center">
          <p className="fw-semibold text-cs-dark mb-1">
            Nu am găsit niciun rezultat pentru „{activeQuery}”.
          </p>
          <p className="small text-cs-muted mb-3">
            Încearcă un alt titlu sau revino la lista de producții populare.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              setActiveQuery("");
              fetchPopularShows();
            }}
            className="btn btn-cs-outline rounded-pill px-4 py-2 small"
          >
            Resetează căutarea
          </button>
        </div>
      ) : (
        /* Grid responsive: 1 coloana pe telefon mic, 2 pe sm, 3 pe md si 6 coloane pe desktop (lg) */
        <>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3">
            {shows.map((show) => (
              <div key={show.id} className="col">
                {/* Randam componenta-copil ShowCard si ii trimitem datele prin props */}
                <ShowCard
                  show={show}
                  isFavorite={favorites.some((fav) => fav.id === show.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              </div>
            ))}
          </div>

          {/* Buton de paginare dinamica pentru a incarca urmatoarele titluri */}
          {hasMore && (
            <div className="text-center pt-3">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="btn btn-cs-outline rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 fw-semibold"
              >
                {loadingMore ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    />
                    <span>Se încarcă...</span>
                  </>
                ) : (
                  <>
                    <PlusCircle style={{ width: 17, height: 17 }} />
                    <span>Încarcă mai multe titluri</span>
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
