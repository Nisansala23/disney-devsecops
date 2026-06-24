const express = require('express');
const router = express.Router();

const movies = [
  { id: 1, title: 'The Avengers', genre: 'Action', rating: 8.0, year: 2012 },
  { id: 2, title: 'Iron Man', genre: 'Action', rating: 7.9, year: 2008 },
  { id: 3, title: 'Spider-Man', genre: 'Action', rating: 7.4, year: 2002 },
  { id: 4, title: 'Black Panther', genre: 'Action', rating: 7.3, year: 2018 },
  { id: 5, title: 'Thor', genre: 'Action', rating: 7.0, year: 2011 },
  { id: 6, title: 'Captain America', genre: 'Action', rating: 6.9, year: 2011 },
  { id: 7, title: 'Doctor Strange', genre: 'Sci-Fi', rating: 7.5, year: 2016 },
  { id: 8, title: 'Guardians of the Galaxy', genre: 'Comedy', rating: 8.0, year: 2014 },
];

// GET all movies
router.get('/', (req, res) => {
  res.json({ success: true, count: movies.length, data: movies });
});

// GET single movie
router.get('/:id', (req, res) => {
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
  res.json({ success: true, data: movie });
});

module.exports = router;
