import axios from "axios";

export const STRAPI_URL = 
  process.env.NEXT_PUBLIC_STRAPI_URL || 
  "https://find-event-vendors-frontend-production.up.railway.app";

export const strapi = axios.create({
  baseURL: `${STRAPI_URL}/api`,
});
