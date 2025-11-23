// src/api/animeApi.js
import axios from "axios";

const BASE_URL =
  process.env.EXPO_PUBLIC_ANIME_BASE_URL || "https://anime-db.p.rapidapi.com";
const RAPIDAPI_KEY = process.env.EXPO_PUBLIC_RAPIDAPI_KEY || "";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "X-RapidAPI-Key": RAPIDAPI_KEY,
    "X-RapidAPI-Host": "anime-db.p.rapidapi.com",
  },
});

// Get popular anime (using ranking)
export const getPopularAnime = async () => {
  const res = await api.get("/anime", {
    params: {
      page: 1,
      size: 20,
      sortBy: "ranking",
      sortOrder: "asc",
    },
  });
  // Anime DB returns { data: [...], metadata: {...} }
  return res.data.data;
};

// Search anime by name
export const searchAnime = async (query) => {
  const res = await api.get("/anime", {
    params: {
      page: 1,
      size: 20,
      search: query,
    },
  });
  return res.data.data;
};
