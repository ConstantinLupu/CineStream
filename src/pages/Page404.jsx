import React from "react";
// importam Link pentru navigare declarativa spre "/acasa" si useNavigate pentru navigare programatica in istoric
import { Link, useNavigate } from "react-router-dom";
import { Film, ArrowLeft, Compass } from "lucide-react";

// exportam pagina Page404 pentru a fi importata in App.jsx si afisata ca element-copil la rute gresite (path: "*" si errorElement)
export default function Page404() {
  // hook-ul useNavigate() ne returneaza o functie cu care putem naviga inapoi in istoricul browserului (-1)
  const navigate = useNavigate();

  return (
    <div className="cs-card cs-rounded-3xl p-5 text-center mx-auto cs-max-w-3xl my-3">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle bg-cs-accent-tint text-cs-accent mb-3"
        style={{ width: 72, height: 72 }}
      >
        <Compass style={{ width: 36, height: 36 }} />
      </div>

      <div className="display-1 fw-bold text-cs-primary mb-2">404</div>

      <h1 className="fw-bold text-cs-dark fs-3 mb-3">
        Pagina căutată nu a fost găsită
      </h1>

      <p className="text-cs-muted mx-auto cs-max-w-2xl mb-4">
        Adresa URL introdusă nu există sau a fost mutată. Poți reveni rapid în
        catalogul de filme și seriale sau la pagina anterioară.
      </p>

      {/* Doua optiuni de revenire: componenta Link catre "/acasa" sau buton care apeleaza navigate(-1) */}
      <div className="d-flex flex-wrap align-items-center justify-content-center gap-3">
        <Link
          to="/acasa"
          className="btn btn-cs-primary rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
        >
          <Film style={{ width: 17, height: 17 }} />
          <span>Înapoi la Căutare Filme</span>
        </Link>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="btn btn-cs-outline rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2"
        >
          <ArrowLeft style={{ width: 17, height: 17 }} />
          <span>Pagina anterioară</span>
        </button>
      </div>
    </div>
  );
}
