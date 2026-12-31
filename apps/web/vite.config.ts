/**
 * Purpose: Vite + Vitest configuration for the Bibliochamp web app.
 * Why: single source for dev-server port, React plugin, and test discovery.
 * Built by Czerny Systems (https://www.czernysystems.com).
 */
// ===== Imports =====
import { defineConfig } from "vite"; // Vite config helper.
import react from "@vitejs/plugin-react"; // React fast-refresh / JSX transform.

// ===== Constants =====
const DEV_SERVER_PORT = 5173; // Fixed local port so docs and links stay stable.

// ===== Core Logic =====
export default defineConfig({
  plugins: [react()], // Enable React support.
  server: { port: DEV_SERVER_PORT }, // Pin the dev server port.
  preview: { port: DEV_SERVER_PORT }, // Pin the preview port to match.
  test: { environment: "node", include: ["src/**/*.test.{ts,tsx}"] }, // Pure-logic tests run in Node.
});
