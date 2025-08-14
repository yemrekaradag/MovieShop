import { useEffect, useState } from "react";
import React from "react";

const api_key = "486f694af6cf8169f58a29d18e2a53d4";

export default function useMovies(query) {
  const [movies, setMovies] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResult, setTotalResult] = useState(0);

  function nextPage() {
    setCurrentPage(currentPage + 1);
  }

  function previousPage() {
    setCurrentPage(currentPage - 1);
  }

  useEffect(
    function () {
      const controller = new AbortController();
      const signal = controller.signal;

      async function getMovies(page) {
        try {
          setLoading(true);
          setError(null);
          const response = await fetch(
            `https://api.themoviedb.org/3/search/movie?api_key=${api_key}&query=${query}&page=${page}`,
            { signal: signal }
          );

          if (!response.ok) {
            throw new Error("Network response was not ok");
          }

          const data = await response.json();

          if (data.results.length === 0) {
            throw new Error(`No movies found for the query: ${query}`);
          }

          setMovies(data.results);
          setTotalPages(data.total_pages);
          setTotalResult(data.total_results);
        } catch (error) {
          if (error.name === "AbortError") {
            //console.log("aborted...");
          } else {
            setError(error.message);
          }
        }

        setLoading(false);
      }

      if (query.length < 4) {
        setMovies([]);
        setError(null);
        return;
      }

      getMovies(currentPage);

      return () => {
        controller.abort();
      };
    },
    [query, currentPage]
  );

  return {
    movies,
    loading,
    error,
    currentPage,
    totalPages,
    totalResult,
    nextPage,
    previousPage,
  };
}
