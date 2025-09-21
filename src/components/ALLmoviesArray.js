import { TopTrending } from "../components/movie_data_full";
import { TopRating } from "../components/movie_data_full";
import { popular } from "../components/movie_data_full";
import { seriesData } from "../components/movie_data_full";

export const allMovies = [
  ...TopTrending,
  ...TopRating,
  ...popular,
  ...seriesData,
];
