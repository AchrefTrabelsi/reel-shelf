// mockMovies.js
// Initial seed data for the app.
// Each movie has: title, description, posterURL, rating (0-5), trailerURL.
// trailerURL is an *embeddable* link (youtube.com/embed/... ), not a
// regular watch link, so it can be dropped straight into an <iframe>.

const mockMovies = [
  {
    id: 1,
    title: "Nightfall Station",
    description:
      "A lone signal operator uncovers a conspiracy buried beneath an abandoned subway line.",
    posterURL: "https://picsum.photos/seed/nightfall/300/450",
    rating: 4.5,
    trailerURL: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Paper Boats",
    description:
      "Two estranged siblings retrace their late father's river journey across three countries.",
    posterURL: "https://picsum.photos/seed/paperboats/300/450",
    rating: 3.5,
    trailerURL: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "The Glass Orchard",
    description:
      "A greenhouse botanist discovers her experimental garden is rewriting its own DNA.",
    posterURL: "https://picsum.photos/seed/glassorchard/300/450",
    rating: 4,
    trailerURL: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 4,
    title: "Static & Salt",
    description:
      "A washed-up radio DJ broadcasts one last show from a lighthouse during a coastal storm.",
    posterURL: "https://picsum.photos/seed/staticsalt/300/450",
    rating: 2.5,
    trailerURL: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
];

export default mockMovies;
