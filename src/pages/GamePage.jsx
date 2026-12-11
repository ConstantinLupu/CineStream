import React, { useState } from "react";
import { Gamepad2, RotateCcw, Maximize2 } from "lucide-react";

export default function GamePage() {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="py-3 py-md-4">
      {/* Antet secțiune 4. Games */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div>
          <span className="badge rounded-pill px-3 py-2 mb-2 bg-cs-primary text-white">
            Etapa 4 • Zonă Interactivă
          </span>
          <h1 className="h3 fw-bold text-cs-dark mb-1 d-flex align-items-center gap-2">
            <Gamepad2
              style={{ width: 26, height: 26 }}
              className="text-cs-accent"
            />
            <span>4. CineStream Games</span>
          </h1>
          <p className="small text-cs-muted mb-0">
            Mini-aplicație interactivă realizată în HTML, CSS și JavaScript pur,
            integrată în tema CineStream.
          </p>
        </div>

        {/* Controale rapide joc */}
        <div className="d-flex flex-wrap align-items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadKey((prev) => prev + 1)}
            className="btn btn-cs-outline rounded-pill px-3 py-2 small fw-semibold d-inline-flex align-items-center gap-2"
          >
            <RotateCcw style={{ width: 15, height: 15 }} />
            <span>Reîncarcă jocul</span>
          </button>

          <a
            href="/games/index.joc.html"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cs-primary rounded-pill px-3 py-2 small fw-semibold d-inline-flex align-items-center gap-2"
          >
            <Maximize2 style={{ width: 15, height: 15 }} />
            <span>Ecran complet</span>
          </a>
        </div>
      </div>

      {/* Container iframe joc */}
      <div className="cs-card cs-rounded-3xl overflow-hidden shadow-sm border border-cs">
        <iframe
          key={reloadKey}
          src="/games/index.joc.html"
          title="CineStream Games"
          className="w-100 border-0 d-block cs-game-iframe"
          style={{ minHeight: "650px" }}
        />
      </div>
    </div>
  );
}
