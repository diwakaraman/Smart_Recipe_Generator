const mongoose = require('mongoose');

const nutritionSchema = new mongoose.Schema(
  {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
  },
  { _id: false }
);

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    cuisine: String,
    image: String,
    ingredients: [
      {
        name: String,
        quantity: String,
      },
    ],
    steps: [String],
    nutrition: nutritionSchema,
    dietaryTags: [String],
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
    cookTime: Number,
    baseServings: { type: Number, default: 2 },
    ratings: [
      {
        userId: String,
        score: Number,
      },
    ],
  },
  { timestamps: true }
);

recipeSchema.virtual('averageRating').get(function averageRating() {
  if (!this.ratings?.length) return null;
  const sum = this.ratings.reduce((acc, rating) => acc + rating.score, 0);
  return Number((sum / this.ratings.length).toFixed(1));
});

const Recipe = mongoose.model('Recipe', recipeSchema);

module.exports = Recipe;

