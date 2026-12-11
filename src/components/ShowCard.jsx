import React from "react";
// importam Link pentru a trimite utilizatorul catre ruta dinamica de detalii "/show/:id"
import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";

// exportam componenta reutilizabila ShowCard pentru a fi importata in paginile-parinte HomePage.jsx si Favorites.jsx
// ShowCard este o componenta-copil care primeste prin destructurare props-urile { show, isFavorite, onToggleFavorite }
export default function ShowCard({ show, isFavorite, onToggleFavorite }) {
  // pregatim datele afisate pe card (cu imagini si valori de rezerva in caz ca lipsesc din API)
  const image =
    show.image?.medium ||
    "https://via.placeholder.com/210x295?text=Fara+Imagine";
  const rating = show.rating?.average || "N/A";
  const year = show.premiered ? new Date(show.premiered).getFullYear() : "N/A";

  return (
    <div className="card cs-card h-100 overflow-hidden d-flex flex-column">
      <div className="cs-poster-ratio">
        <img src={image} alt={show.name} loading="lazy" />

        {/* Butonul de favorite apeleaza functia onToggleFavorite primita ca prop de la componenta-parinte */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(show);
          }}
          title={isFavorite ? "Elimină de la favorite" : "Adaugă la favorite"}
          className={`cs-fav-btn ${
            isFavorite
              ? "bg-cs-accent text-white border-0"
              : "bg-white text-cs-dark"
          }`}
        >
          <Heart
            style={{
              width: 16,
              height: 16,
              fill: isFavorite ? "currentColor" : "none",
            }}
          />
        </button>

        {/* Afisam nota medie a filmului/serialului */}
        <span
          className="position-absolute bottom-0 start-0 m-2 px-2 py-1 rounded-pill text-white fw-semibold d-inline-flex align-items-center gap-1"
          style={{
            backgroundColor: "rgba(31, 58, 52, 0.85)",
            fontSize: "0.72rem",
          }}
        >
          <Star
            style={{ width: 12, height: 12, color: "#F5B097", fill: "#F5B097" }}
          />
          <span>{rating}</span>
        </span>
      </div>

      <div className="card-body p-3 d-flex flex-column flex-grow-1 justify-content-between gap-2">
        <div>
          <div
            className="d-flex align-items-center justify-content-between small text-cs-muted mb-1"
            style={{ fontSize: "0.75rem" }}
          >
            <span>{year}</span>
            <span>{show.mediaType === "movie" ? "Film" : "Serial TV"}</span>
          </div>
          <h3
            className="fw-bold text-cs-dark fs-6 mb-0 cs-line-clamp-1"
            title={show.name}
          >
            {show.name}
          </h3>
        </div>

        {/* Link trimite id-ul filmului in URL (ex: /show/1399) catre pagina MovieDetails.jsx */}
        <Link
          to={`/show/${show.id}`}
          className="btn btn-cs-outline btn-sm w-100 cs-rounded-xl mt-1"
        >
          Vezi Detalii
        </Link>
      </div>
    </div>
  );
}
