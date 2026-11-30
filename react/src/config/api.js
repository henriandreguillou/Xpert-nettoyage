/*const RAW_URL = import.meta.env?.VITE_API_URL || "http://localhost:5000";*/
const RAW_URL = import.meta.env?.VITE_API_URL || "https://api.xpert-nettoyage.fr";

// Base propre de l'API avec /api inclus
export const API_URL = `${RAW_URL.replace(/\/$/, "")}/api`;