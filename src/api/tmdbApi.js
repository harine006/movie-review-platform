const API_KEY = 'd99e39c30087b55bf7fe73c477e7012d';  // Use the **API Key (v3)** not the read token

const BASE_URL = 'https://api.themoviedb.org/3';


export const fetchPopularTVShows = async () => {
  const res = await fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US&page=1`);
  if (!res.ok) throw new Error("Failed to fetch popular TV shows");
  return res.json();
};

export const fetchTVShowDetails = async (tvId) => {
  const res = await fetch(`${BASE_URL}/tv/${tvId}?api_key=${API_KEY}&language=en-US`);
  if (!res.ok) throw new Error("Failed to fetch TV show details");
  return res.json();
};

export const fetchTVShowReviews = async (tvId) => {
  const res = await fetch(`${BASE_URL}/tv/${tvId}/reviews?api_key=${API_KEY}&language=en-US`);
  if (!res.ok) throw new Error("Failed to fetch TV show reviews");
  return res.json();
};