const Recipe = require('../models/Recipe');
const { formatRecipeResponse } = require('../utils/recipeGenerator');
const { ensureUser } = require('../utils/userHelper');

const updatePreferences = async (req, res, next) => {
  try {
    const user = await ensureUser(req.params.userId);
    user.dietaryPreferences = req.body.dietaryPreferences || [];
    await user.save();

    res.json({
      message: 'Preferences updated',
      dietaryPreferences: user.dietaryPreferences,
    });
  } catch (error) {
    next(error);
  }
};

const updateFavorite = async (req, res, next) => {
  try {
    const { recipeId, action = 'add' } = req.body;
    if (!recipeId) {
      res.status(400);
      throw new Error('recipeId is required');
    }

    const user = await ensureUser(req.params.userId);
    const alreadySaved = user.savedRecipes.some((id) => id.toString() === recipeId);

    if (action === 'remove') {
      user.savedRecipes = user.savedRecipes.filter((id) => id.toString() !== recipeId);
    } else if (!alreadySaved) {
      user.savedRecipes.push(recipeId);
    }

    await user.save();
    await user.populate('savedRecipes');

    res.json({
      message: 'Favorites updated',
      favorites: user.savedRecipes.map((recipe) => formatRecipeResponse(recipe, { servings: null })),
    });
  } catch (error) {
    next(error);
  }
};

const getFavorites = async (req, res, next) => {
  try {
    const user = await ensureUser(req.params.userId);
    await user.populate('savedRecipes');

    res.json({
      count: user.savedRecipes.length,
      favorites: user.savedRecipes.map((recipe) => formatRecipeResponse(recipe, { servings: null })),
    });
  } catch (error) {
    next(error);
  }
};

const getSuggestions = async (req, res, next) => {
  try {
    const user = await ensureUser(req.params.userId);
    const ratedIds = user.ratedRecipes.map((entry) => entry.recipe);
    let preferredCuisine = [];

    if (ratedIds.length) {
      const ratedRecipes = await Recipe.find({ _id: { $in: ratedIds } });
      const cuisineScores = ratedRecipes.reduce((acc, recipe) => {
        const rating = user.ratedRecipes.find((entry) => entry.recipe.toString() === recipe.id);
        const score = rating?.score || 0;
        acc[recipe.cuisine] = (acc[recipe.cuisine] || 0) + score;
        return acc;
      }, {});
      preferredCuisine = Object.entries(cuisineScores)
        .sort((a, b) => b[1] - a[1])
        .map(([cuisine]) => cuisine);
    }

    const query = {};
    if (preferredCuisine.length) {
      query.cuisine = { $in: preferredCuisine };
    }
    if (user.dietaryPreferences?.length) {
      query.dietaryTags = { $all: user.dietaryPreferences };
    }
    if (user.savedRecipes?.length) {
      query._id = { $nin: user.savedRecipes };
    }

    const suggestions = await Recipe.find(query).limit(5);

    res.json({
      count: suggestions.length,
      suggestions: suggestions.map((recipe) => formatRecipeResponse(recipe, { servings: null })),
    });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await ensureUser(req.params.userId);
    res.json({
      externalId: user.externalId,
      dietaryPreferences: user.dietaryPreferences,
      savedRecipes: user.savedRecipes.length,
      ratedRecipes: user.ratedRecipes.length,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  updatePreferences,
  updateFavorite,
  getFavorites,
  getSuggestions,
  getProfile,
};

