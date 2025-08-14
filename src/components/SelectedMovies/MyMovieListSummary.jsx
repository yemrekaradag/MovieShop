import { getAverage } from "../../Helpers";

export default function MyMovieListSummary({ selectedMovies }) {
  const avgRating = getAverage(
    selectedMovies.map((sm) => sm.vote_average)
  ).toFixed(1);
  const avgUserRating = getAverage(
    selectedMovies.map((sm) => sm.userRating)
  ).toFixed(1);
  const avgDuration = getAverage(
    selectedMovies.map((sm) => sm.runtime)
  ).toFixed(0);

  return (
    <div className="card mb-2">
      <div className="card-body">
        <h5>My list [{selectedMovies.length}] movie</h5>
        <div className="d-flex justify-content-between">
          <p>
            <i className="bi bi-star-fill text-warning me-1"></i>
            <span>{avgRating}</span>
          </p>
          <p>
            <i className="bi bi-stars text-warning me-1"></i>
            <span>{avgUserRating}</span>
          </p>
          <p>
            <i className="bi bi-hourglass-split text-warning me-1"></i>
            <span>{avgDuration} min</span>
          </p>
        </div>
      </div>
    </div>
  );
}
