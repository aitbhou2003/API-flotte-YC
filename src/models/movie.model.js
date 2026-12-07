const { required } = require("joi");
const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      // required: true,
      // trim: true,
      // minlength: 2,
    },

    description: {
      type: String,
    },

    year: {
      type: Number,
      // min: 1888,
      // max: new Date().getFullYear(),
    },

    genre: {
      type: String,
      // trim: true,
      enum: [
        "Action",
        "Comedy",
        "Drama",
        "Horror",
        "Romance",
        "Science Fiction",
        "Thriller",
      ],
    },
  },
  {
    timestamps: true,
  },
);

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;
