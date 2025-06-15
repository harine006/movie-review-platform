const API_KEY = 'd99e39c30087b55bf7fe73c477e7012d';  // Use the **API Key (v3)** not the read token

const BASE_URL = 'https://api.themoviedb.org/3';

export const fetchMCUMovies = async () => {
  const collectionId = '131292'; // ✅ Marvel Cinematic Universe Collection ID
  const response = await fetch(`https://api.themoviedb.org/3/collection/${collectionId}?api_key=${API_KEY}`);
  const data = await response.json();
  return data;  // data.parts is the array of MCU movies
};

export const fetchDisneyMovies = async () => {
  const res = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_companies=2&language=en-US`);
  return res.json();
};

export const fetchGenres = async () => {
  const res = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`);
  return res.json();
};

export const fetchPopularMovies = async () => {
  const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
  if (!response.ok) throw new Error("Failed to fetch popular movies");
  return response.json();
};
export const fetchDCMovies = async () => {
  const response = await fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_companies=429&sort_by=popularity.desc`);
  const data = await response.json();
  return data;
};