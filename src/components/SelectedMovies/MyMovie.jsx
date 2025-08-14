export default function MyMovie({ movie, onDeleteFromSelectedMovies }) {
  return (
    <div className="card mb-2">
      <div className="row">
        <div className="col-4">
          <img
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w440_and_h660_face${movie.poster_path}`
                : "/img/no-image.jpg"
            }
            alt={movie.title}
            className="img-fluid rounded-start"
          />
        </div>
        <div className="col-8">
          <div className="card-body">
            <h6 className="card-title">{movie.title}</h6>
            <div className="d-flex justify-content-between">
              <p>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <span>{movie.vote_average?.toFixed(1)}</span>
              </p>
              <p>
                <i className="bi bi-hourglass text-warning me-1"></i>
                <span>{movie.runtime} min</span>
              </p>
            </div>
            <button
              className="btn btn-danger"
              onClick={() => onDeleteFromSelectedMovies(movie.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
