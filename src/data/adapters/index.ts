import axios from "axios";
import applyCaseMiddleware from "axios-case-converter";
import { TMDB_API_URL } from "src/domain/tmdb/constants";

export const baseApiClient = applyCaseMiddleware(axios.create());

// SSR only
export const tmdbApiClient = applyCaseMiddleware(
  axios.create({
    baseURL: TMDB_API_URL,
    params: {
      apiKey: process.env.TMDB_API_KEY,
      language: "en-US",
      sessionId: process.env.TMDB_SESSION_KEY,
    },
  })
);

