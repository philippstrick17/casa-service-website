import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import LegalPage from "./components/LegalPage.jsx";
import "./styles.css";

const page = window.location.pathname.split("/").pop()?.toLowerCase();
const legalType =
  page === "impressum.html"
    ? "impressum"
    : page === "datenschutz.html"
      ? "datenschutz"
      : null;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {legalType ? <LegalPage type={legalType} /> : <App />}
  </React.StrictMode>,
);
