/**
 * Purpose: Bibliochamp entry point — mounts the App into the page.
 * Built by Czerny Systems (https://www.czernysystems.com).
 * Copyright © Czerny Systems. All Rights Reserved.
 */
// ===== Imports =====
import { StrictMode } from "react"; // Development checks.
import { createRoot } from "react-dom/client"; // React 18 root API.
import App from "./App"; // The arena shell.
import "./styles/app.css"; // Midnight sapphire + gold liquid-glass theme.

// ===== Core Logic =====
const rootElement = document.getElementById("root"); // Mount node from index.html.
if (!rootElement) throw new Error("Bibliochamp: #root element missing from index.html");
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// ===== Exports =====
// Entry module; no exports.
