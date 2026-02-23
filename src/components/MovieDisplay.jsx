// You can also destructure your props directly from the parameter list
export default function MovieDisplay({ movie }) {
    if (!movie) return <h1>No Movie to Display</h1>;
  if (movie.Response === "False") return <h1>{movie.Error}</h1>;

  return (
    <>
      <h1>{movie.Title}</h1>
      <h2>{movie.Genre}</h2>
      <img src={movie.Poster} alt={movie.Title} />
      <h2>{movie.Year}</h2>
    </>
  );
}