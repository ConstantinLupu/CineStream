import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Film,
  Presentation,
  Search,
  Heart,
  Award,
  Gamepad2,
  BookOpen,
  Menu,
  X,
} from "lucide-react";

export default function Navbar({ favoritesCount = 0, onOpenGuide }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;
  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    {
      to: "/",
      label: "1. Prezentare",
      icon: Presentation,
      badge: 0,
    },
    {
      to: "/acasa",
      label: "2. Căutare Filme",
      icon: Search,
      badge: 0,
    },
    {
      to: "/favorites",
      label: "Favorite",
      icon: Heart,
      badge: favoritesCount,
    },
    {
      to: "/final",
      label: "3. Final & Mulțumiri",
      icon: Award,
      badge: 0,
    },
    {
      to: "/games",
      label: "4. Games",
      icon: Gamepad2,
      badge: 0,
    },
  ];

  return (
    <header className="cs-navbar sticky-top border-bottom border-cs bg-cs-light">
      <div className="container py-2 py-md-3">
        <div className="d-flex align-items-center justify-content-between gap-2">
          {/* Logo CineStream */}
          <Link
            to="/acasa"
            onClick={closeMenu}
            className="d-inline-flex align-items-center gap-2 text-decoration-none"
          >
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-3 bg-cs-primary text-white"
              style={{ width: 34, height: 34 }}
            >
              <Film style={{ width: 18, height: 18 }} />
            </span>
            <span className="fw-bold fs-5 text-cs-dark">CineStream</span>
          </Link>

          {/* Meniu Desktop */}
          <nav className="d-none d-md-flex align-items-center gap-1 gap-lg-2 flex-wrap">
            {navLinks.map((item) => {
              const IconComponent = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`cs-nav-link rounded-pill px-3 py-1 small fw-medium text-decoration-none d-inline-flex align-items-center gap-1 ${
                    active ? "active bg-cs-dark text-white" : "text-cs-dark"
                  }`}
                >
                  <IconComponent style={{ width: 15, height: 15 }} />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span className="badge rounded-pill bg-cs-accent text-white ms-1">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Buton 5. Ghid Tehnic (deschide modalul Read-Only) */}
            <button
              type="button"
              onClick={onOpenGuide}
              className="cs-nav-link btn btn-sm rounded-pill px-3 py-1 small fw-medium d-inline-flex align-items-center gap-1 border border-cs text-cs-primary bg-white"
            >
              <BookOpen style={{ width: 15, height: 15 }} />
              <span>5. Ghid Tehnic</span>
            </button>
          </nav>

          {/* Butoane compacte Mobil */}
          <div className="d-flex d-md-none align-items-center gap-2">
            <Link
              to="/favorites"
              onClick={closeMenu}
              className="btn btn-sm btn-cs-outline rounded-pill px-2 py-1 d-inline-flex align-items-center gap-1"
            >
              <Heart style={{ width: 15, height: 15 }} />
              {favoritesCount > 0 && (
                <span className="badge rounded-pill bg-cs-accent text-white">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="btn btn-sm btn-cs-outline rounded-3 p-2"
              aria-label="Meniu navigație"
            >
              {mobileMenuOpen ? (
                <X style={{ width: 18, height: 18 }} />
              ) : (
                <Menu style={{ width: 18, height: 18 }} />
              )}
            </button>
          </div>
        </div>

        {/* Dropdown Mobil */}
        {mobileMenuOpen && (
          <nav className="d-md-none mt-2 pt-2 border-top border-cs d-flex flex-column gap-1">
            {navLinks.map((item) => {
              const IconComponent = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={`cs-nav-link rounded-3 px-3 py-2 small fw-medium text-decoration-none d-flex align-items-center justify-content-between ${
                    active ? "active bg-cs-dark text-white" : "text-cs-dark"
                  }`}
                >
                  <span className="d-inline-flex align-items-center gap-2">
                    <IconComponent style={{ width: 16, height: 16 }} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge > 0 && (
                    <span className="badge rounded-pill bg-cs-accent text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => {
                closeMenu();
                if (onOpenGuide) onOpenGuide();
              }}
              className="cs-nav-link btn btn-sm rounded-3 px-3 py-2 small fw-medium d-flex align-items-center gap-2 text-start text-cs-primary bg-white border border-cs mt-1"
            >
              <BookOpen style={{ width: 16, height: 16 }} />
              <span>5. Ghid Tehnic</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
