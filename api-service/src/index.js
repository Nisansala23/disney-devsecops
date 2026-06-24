const express = require('express');
const cors = require('cors');
const moviesRouter = require('./routes/movies');
const healthRouter = require('./routes/health');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/movies', moviesRouter);
app.use('/health', healthRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Disney Streaming API Service', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`API Service running on port ${PORT}`);
});

module.exports = app;
