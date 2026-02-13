// src/api/http.js (หรือชื่อใกล้เคียง)

import axios from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 5000,
});
