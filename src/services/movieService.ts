import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_TOKEN;

export const fetchMovies = async (query: string, page: number) => {
  const response = await axios.get(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: {
        query,
        page,
      },
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  );

  return response.data;
};