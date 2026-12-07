const router = require("express").Router();
const Movie = require("../controllers/movie.controller");

router.post("/movies", Movie.createMovie);
router.get("/movies", Movie.getAllMovies);

module.exports = {
  router,
};
