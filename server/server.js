

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const recipeRoutes = require('./routes/recipes');

app.use(express.json());
app.use('/api/recipes', recipeRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((error) => console.log('MongoDB Connection Error:', error.message));

app.get('/', (req, res) => {
  res.send('Recipe House API is running!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

