import { useEffect } from "react";
import React from "react";

const api_key = "486f694af6cf8169f58a29d18e2a53d4";

export default function useMovieDetails(id) {
  const [movie, setMovie] = React.useState({});
  const [loading, setLoading] = React.useState(false);

  useEffect(
    function () {
      async function getMovieDetails() {
        setLoading(true);
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${api_key}`
        );

        const data = await response.json();
        setMovie(data);
        setLoading(false);
      }

      getMovieDetails();
    },
    [id]
  );

  return { movie, loading };
}
