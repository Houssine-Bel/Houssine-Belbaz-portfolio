import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope";
import "lenis/dist/lenis.css";
import "./exhibition/exhibition.css";
import i18n from "./i18n";
import App from "./App";

document.documentElement.lang = i18n.resolvedLanguage ?? "fr";
document.documentElement.dir = i18n.resolvedLanguage === "ar" ? "rtl" : "ltr";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
