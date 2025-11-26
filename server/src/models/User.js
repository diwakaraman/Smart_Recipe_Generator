const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema(
  {
    recipe: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' },
    score: Number,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    externalId: { type: String, index: true, unique: true },
    name: { type: String, default: 'Guest' },
    dietaryPreferences: [String],
    savedRecipes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' }],
    ratedRecipes: [ratingSchema],
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

module.exports = User;

