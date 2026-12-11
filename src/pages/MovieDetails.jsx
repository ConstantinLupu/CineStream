import React, { useState, useEffect } from "react";
// importam useParams pentru a extrage id-ul filmului din URL (/show/:id) si Link pentru navigarea inapoi spre catalog
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Star,
  Calendar,
  Clock,
  Users,
  PlayCircle,
  ExternalLink,
  AlertCircle,
} from "lucide-react";

// preluam cheia personala TMDB API din fisierul .env (sau folosim cheia de rezerva pentru rulare locala fara .env)
const API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "6de5a3dd794ccaaae7f3a996ab4f0137";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_BASE_URL = "https://image.tmdb.org/t/p/w500";

// exportam pagina MovieDetails pentru a fi importata in App.jsx si legata de ruta dinamica "/show/:id"
// MovieDetails este o componenta-copil care primeste props-urile { favorites, onToggleFavorite } de la parintele App.jsx
export default function MovieDetails({ favorites, onToggleFavorite }) {
  // hook-ul useParams() citeste parametrul dinamic :id trimis in URL de componenta ShowCard (ex: /show/1399 -> id = "1399")
  const { id } = useParams();
  // stari locale pentru detaliile titlului, tipul productiei (serial sau film), cheia trailerului YouTube, loading si erori
  const [details, setDetails] = useState(null);
  const [mediaType, setMediaType] = useState("tv");
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect ruleaza la montarea paginii si de fiecare data cand se schimba parametrul [id] din URL
  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      setTrailerKey(null);

      try {
        // 1. Verificam mai intai daca id-ul apartine unui serial TV (/tv/:id)
        let currentType = "tv";
        let response = await fetch(
          `${BASE_URL}/tv/${id}?api_key=${API_KEY}&language=ro-RO&append_to_response=credits,videos&include_video_language=ro,en,null`,
        );

        // 2. Daca nu este gasit ca serial, refacem cererea pe endpoint-ul de filme (/movie/:id)
        if (!response.ok) {
          currentType = "movie";
          response = await fetch(
            `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ro-RO&append_to_response=credits,videos&include_video_language=ro,en,null`,
          );
        }

        if (!response.ok) {
          throw new Error("Nu am găsit detalii pentru acest titlu în TMDB.");
        }

        const data = await response.json();

        // 3. Fallback: daca descrierea in romana lipseste, o preluam in engleza (en-US)
        if (!data.overview) {
          const enRes = await fetch(
            `${BASE_URL}/${currentType}/${id}?api_key=${API_KEY}&language=en-US`,
          );
          if (enRes.ok) {
            const enData = await enRes.json();
            data.overview = enData.overview;
          }
        }

        // 4. Extragem trailerul oficial de pe YouTube din lista videos.results
        const youtubeVideos = (data.videos?.results || []).filter(
          (v) => v.site === "YouTube",
        );
        const bestTrailer =
          youtubeVideos.find((v) => v.type === "Trailer" && v.official) ||
          youtubeVideos.find((v) => v.type === "Trailer") ||
          youtubeVideos[0];

        if (bestTrailer) {
          setTrailerKey(bestTrailer.key);
        }

        setMediaType(currentType);
        setDetails(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  // Afisam indicatorul de incarcare cat timp asteptam raspunsul de la TMDB API
  if (loading) {
    return (
      <div className="cs-card cs-rounded-3xl p-5 text-center">
        <div className="spinner-border text-cs-primary mb-3" role="status">
          <span className="visually-hidden">Se încarcă...</span>
        </div>
        <p className="text-cs-muted mb-0 fw-medium">
          Se încarcă detaliile și trailerul oficial...
        </p>
      </div>
    );
  }

  // Afisam mesaj de eroare daca titlul nu exista sau cererea a esuat
  if (error || !details) {
    return (
      <div className="cs-card cs-rounded-3xl p-5 text-center">
        <AlertCircle
          className="text-cs-accent mx-auto mb-3"
          style={{ width: 40, height: 40 }}
        />
        <h2 className="fw-bold text-cs-dark fs-4 mb-2">
          Titlul nu a putut fi încărcat
        </h2>
        <p className="text-cs-body small mb-4">{error}</p>
        <Link to="/acasa" className="btn btn-cs-primary rounded-pill px-4">
          Înapoi la catalog
        </Link>
      </div>
    );
  }

  // pregatim variabilele derivate din obiectul details pentru afisare
  const title = details.name || details.title || "Fără titlu";
  const releaseDate = details.first_air_date || details.release_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : "N/A";
  const rating = details.vote_average ? details.vote_average.toFixed(1) : "N/A";
  const poster = details.poster_path
    ? `${IMG_BASE_URL}${details.poster_path}`
    : "https://via.placeholder.com/400x600?text=Fara+Imagine";

  const runtime =
    mediaType === "movie"
      ? details.runtime
        ? `${details.runtime} min`
        : null
      : details.number_of_seasons
        ? `${details.number_of_seasons} sezoane`
        : null;

  const cast = (details.credits?.cast || []).slice(0, 8);
  const isFavorite = favorites.some((fav) => fav.id === details.id);

  // normalizam obiectul filmului astfel incat sa poata fi salvat in lista favorites in acelasi format ca pe HomePage
  const normalizedShow = {
    id: details.id,
    name: title,
    mediaType,
    image: details.poster_path ? { medium: poster } : null,
    rating: {
      average: details.vote_average
        ? Number(details.vote_average.toFixed(1))
        : null,
    },
    premiered: releaseDate || null,
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* Buton Link de intoarcere catre ruta "/acasa" fara refresh */}
      <div>
        <Link
          to="/acasa"
          className="btn btn-cs-outline rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2 small"
        >
          <ArrowLeft style={{ width: 16, height: 16 }} />
          <span>Înapoi la Căutare Filme</span>
        </Link>
      </div>

      {/* Card principal cu detalii impartit in 2 coloane (poster + informatii) */}
      <div className="cs-card cs-rounded-3xl p-4 p-sm-5">
        <div className="row g-4 align-items-start">
          {/* Coloana stanga: Posterul filmului/serialului */}
          <div className="col-12 col-md-4 col-lg-3">
            <div className="cs-poster-ratio cs-rounded-2xl shadow-sm">
              <img src={poster} alt={title} />
            </div>
          </div>

          {/* Coloana dreapta: Titlu, buton favorite, rating, genuri, sinopsis si distributie */}
          <div className="col-12 col-md-8 col-lg-9 d-flex flex-column gap-3">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
              <span className="badge rounded-pill bg-cs-primary-soft text-cs-primary px-3 py-2 fw-bold">
                {mediaType === "movie" ? "FILM" : "SERIAL TV"}
              </span>

              {/* Apeleaza functia onToggleFavorite primita ca prop de la parintele App.jsx */}
              <button
                type="button"
                onClick={() => onToggleFavorite(normalizedShow)}
                className={`btn rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 ${
                  isFavorite ? "btn-cs-accent" : "btn-cs-outline"
                }`}
              >
                <Heart
                  style={{
                    width: 16,
                    height: 16,
                    fill: isFavorite ? "currentColor" : "none",
                  }}
                />
                <span>
                  {isFavorite ? "Salvat la Favorite" : "Adaugă la Favorite"}
                </span>
              </button>
            </div>

            <h1 className="fw-bold text-cs-dark display-6 mb-0">{title}</h1>

            {details.tagline && (
              <p className="fst-italic text-cs-muted mb-0">
                „{details.tagline}”
              </p>
            )}

            {/* Meta Informatii (nota, anul, durata/sezoane) */}
            <div className="d-flex flex-wrap align-items-center gap-3 small fw-semibold text-cs-body">
              <span className="d-inline-flex align-items-center gap-1">
                <Star
                  style={{
                    width: 16,
                    height: 16,
                    color: "#C86D51",
                    fill: "#C86D51",
                  }}
                />
                <span>{rating} / 10</span>
              </span>

              <span className="d-inline-flex align-items-center gap-1">
                <Calendar style={{ width: 16, height: 16 }} />
                <span>{year}</span>
              </span>

              {runtime && (
                <span className="d-inline-flex align-items-center gap-1">
                  <Clock style={{ width: 16, height: 16 }} />
                  <span>{runtime}</span>
                </span>
              )}
            </div>

            {/* Genuri */}
            {details.genres?.length > 0 && (
              <div className="d-flex flex-wrap gap-2">
                {details.genres.map((g) => (
                  <span
                    key={g.id}
                    className="badge rounded-pill bg-cs-muted text-cs-dark border-cs px-3 py-2 fw-medium"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {/* Sinopsis */}
            <div className="pt-2">
              <h2 className="fw-bold text-cs-dark fs-6 text-uppercase mb-2">
                Descriere / Sinopsis
              </h2>
              <p className="text-cs-body lh-lg mb-0">
                {details.overview ||
                  "Nu există încă o descriere disponibilă pentru acest titlu."}
              </p>
            </div>

            {/* Distributie Principala (primii 8 actori) */}
            {cast.length > 0 && (
              <div className="pt-2">
                <h2 className="fw-bold text-cs-dark fs-6 text-uppercase mb-2 d-flex align-items-center gap-2">
                  <Users
                    style={{ width: 16, height: 16 }}
                    className="text-cs-primary"
                  />
                  <span>Distribuție Principală</span>
                </h2>
                <div className="d-flex flex-wrap gap-2">
                  {cast.map((actor) => (
                    <span
                      key={actor.id}
                      className="px-3 py-1 cs-rounded-xl bg-cs-cream border-cs small text-cs-dark"
                    >
                      <strong>{actor.name}</strong>
                      {actor.character && (
                        <span className="text-cs-muted">
                          {" "}
                          ({actor.character})
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sectiune Trailer Oficial YouTube (afisata doar daca exista trailerKey) */}
      {trailerKey && (
        <div className="cs-card cs-rounded-3xl p-4 p-sm-5">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <h2 className="fw-bold text-cs-dark fs-5 mb-0 d-flex align-items-center gap-2">
              <PlayCircle
                className="text-cs-accent"
                style={{ width: 22, height: 22 }}
              />
              <span>Trailer Oficial</span>
            </h2>
            <a
              href={`https://www.youtube.com/watch?v=${trailerKey}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cs-outline btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1"
            >
              <span>Deschide pe YouTube</span>
              <ExternalLink style={{ width: 14, height: 14 }} />
            </a>
          </div>

          <div className="ratio ratio-16x9 cs-rounded-2xl overflow-hidden bg-dark">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${trailerKey}`}
              title={`Trailer ${title}`}
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
