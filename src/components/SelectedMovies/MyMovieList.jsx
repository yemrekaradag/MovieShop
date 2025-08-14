import MyMovie from "./MyMovie";

export default function MyMovieList({
  selectedMovies,
  onDeleteFromSelectedMovies,
}) {
  return selectedMovies.map((movie) => (
    <MyMovie
      movie={movie}
      key={movie.id}
      onDeleteFromSelectedMovies={onDeleteFromSelectedMovies}
    />
  ));
}
