import axios from "axios";

// In development, VITE_API_URL is left empty so requests go to "/api/..."
// and Vite's dev proxy (see vite.config.js) forwards them to the local
// backend on port 5000 — no CORS issues on your machine.
//
// In production (Netlify build), VITE_API_URL is set to the live Render
// backend URL (see frontend/.env.production), so requests go straight to
// https://zaidi-homoeo-clinic.onrender.com/api/...
const baseURL = import.meta.env.VITE_API_URL || "";

const api = axios.create({
  baseURL,
  timeout: 60000, // generous timeout: Render free tier can take ~30-50s to wake up
});

export default api;
