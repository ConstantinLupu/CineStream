// importam StrictMode din React pentru verificari suplimentare in timpul dezvoltarii
import { StrictMode } from "react";
// importam createRoot pentru a conecta React la DOM-ul real al browserului
import { createRoot } from "react-dom/client";
// importam mai intai stilurile de baza din Bootstrap 5, apoi index.css pentru a suprascrie tema CineStream
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
// importam componenta principala App (exportata din App.jsx), care va fi primul copil montat in #root
import App from "./App.jsx";

// 1. Identificam elementul-parinte #root din index.html
const rootElement = document.getElementById("root");

// 2. Initializam radacina Virtual DOM in #root si randam componenta-copil <App />
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
