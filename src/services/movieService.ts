import axios from "axios";
import { type Movie } from "../types/movie";

interface MovieResponse {
    results: Movie[];
    page: number;
    total_pages: number;
    total_results: number;
}
const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const BASE_URL = "https://api.themoviedb.org/3/search/movie"; 

export const searchMovies = async (query: string, page: number): Promise<MovieResponse> => {
    if (!TMDB_TOKEN) {
        throw new Error("Missing TMDB_TOKEN in environment variables");
    }
  const {data} = await axios.get<MovieResponse>(BASE_URL, {
        params: {
        query,
        page,
        }, 
        headers: {
        Authorization: `Bearer ${TMDB_TOKEN}`
        }
    });  
        return data;
    };