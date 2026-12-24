
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    prepTime: {
      type: Number,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
    },
    servings: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    emoji: {
      type: String,
      default: '',
    },
    ingredients: {
      type: [String],
      required: true,
    },
    instructions: {
      type: [String],
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Recipe', recipeSchema);
