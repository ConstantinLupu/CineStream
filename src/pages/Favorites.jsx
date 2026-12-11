import React from "react";
// importam Link pentru butonul care intoarce utilizatorul in catalog atunci cand lista este goala
import { Link } from "react-router-dom";
import { Heart, Trash2, Film } from "lucide-react";
// importam componenta-copil reutilizabila ShowCard pentru a afisa fiecare titlu salvat
import ShowCard from "../components/ShowCard";

// exportam pagina Favorites pentru a fi importata in App.jsx si legata de ruta "/favorites"
// Favorites este componenta-copil pentru App.jsx (primeste props-urile favorites si onToggleFavorite)
// si este componenta-parinte pentru cardurile ShowCard afisate in pagina!
export default function Favorites({ favorites, onToggleFavorite }) {
  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2">
          <Heart
            className="text-cs-accent"
            style={{ width: 24, height: 24, fill: "currentColor" }}
          />
          <h1 className="fw-bold text-cs-dark fs-3 mb-0">
            Seriale &amp; Filme Favorite ({favorites.length})
          </h1>
        </div>
      </div>

      {/* Randare conditionata: daca array-ul favorites este gol afisam un mesaj, altfel randam grid-ul cu copiii ShowCard */}
      {favorites.length === 0 ? (
        <div className="cs-card cs-rounded-3xl p-5 text-center">
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-cs-accent-tint text-cs-accent mb-3"
            style={{ width: 64, height: 64 }}
          >
            <Heart style={{ width: 30, height: 30 }} />
          </div>
          <h2 className="fw-bold text-cs-dark fs-4 mb-2">
            Lista ta de favorite este goală
          </h2>
          <p className="text-cs-muted mx-auto cs-max-w-2xl mb-4">
            Apasă pe inimioara din colțul oricărui film sau serial din catalog
            pentru a-l salva aici. Lista rămâne salvată automat în browserul
            tău.
          </p>
          {/* Link catre ruta "/acasa" fara reincarcarera paginii */}
          <Link
            to="/acasa"
            className="btn btn-cs-primary rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
          >
            <Film style={{ width: 18, height: 18 }} />
            <span>Explorează catalogul</span>
          </Link>
        </div>
      ) : (
        /* Parcurgem lista favorites cu .map() si afisam fiecare componenta-copil ShowCard + butonul de eliminare */
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-6 g-3">
          {favorites.map((show) => (
            <div key={show.id} className="col d-flex flex-column gap-2">
              <div className="flex-grow-1">
                {/* Trimitem show, isFavorite={true} si onToggleFavorite ca props catre componenta-copil ShowCard */}
                <ShowCard
                  show={show}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                />
              </div>

              <button
                type="button"
                onClick={() => onToggleFavorite(show)}
                className="btn btn-cs-danger-soft btn-sm w-100 cs-rounded-xl py-2 d-inline-flex align-items-center justify-content-center gap-1"
              >
                <Trash2 style={{ width: 14, height: 14 }} />
                <span>Elimină</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
