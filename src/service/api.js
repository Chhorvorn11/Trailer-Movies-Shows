const BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

async function tmdbFetch(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`
    }
  })

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }

  const data = await res.json()
  // return data.results
  return data.results ?? data
}
// all detail
export const getDetails = (type, id) => tmdbFetch(`/${type}/${id}`)

// Movies
export const getTrendingMovies = () => tmdbFetch('/trending/movie/week')

// TV shows
export const getTrendingTVShows = () => tmdbFetch('/trending/tv/week')

// videos (trailers) for a movie or tv show
export const getVideos = (type, id) => tmdbFetch(`/${type}/${id}/videos`)

//search
export const searchMulti = (query) =>
  tmdbFetch(`/search/multi?query=${encodeURIComponent(query)}`)