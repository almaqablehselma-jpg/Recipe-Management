

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const recipeRoutes = require('./routes/recipes');

app.use(express.json());
app.use('/api/recipes', recipeRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
  });
