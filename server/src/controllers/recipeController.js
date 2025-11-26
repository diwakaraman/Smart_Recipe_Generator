const Recipe = require('../models/Recipe');
const { normalizeList, formatRecipeResponse } = require('../utils/recipeGenerator');
const { ensureUser } = require('../utils/userHelper');

const buildRecipeQuery = (filters = {}) => {
  const query = {};

  if (filters.difficulty) {
    query.difficulty = filters.difficulty;
  }

  if (filters.maxCookTime) {
    query.cookTime = { $lte: Number(filters.maxCookTime) };
  }

  if (filters.cuisine) {
    query.cuisine = filters.cuisine;
  }

  if (filters.dietaryTags?.length) {
    query.dietaryTags = { $all: normalizeList(filters.dietaryTags) };
  }

  return query;
};

const listRecipes = async (req, res, next) => {
  try {
    const filters = {
      difficulty: req.query.difficulty,
      maxCookTime: req.query.maxCookTime,
      cuisine: req.query.cuisine,
      dietaryTags: req.query.dietary?.split(','),
    };

    const query = buildRecipeQuery(filters);
    const recipes = await Recipe.find(query).limit(Number(req.query.limit) || 20);

    res.json({
      count: recipes.length,
      recipes: recipes.map((recipe) => formatRecipeResponse(recipe, { servings: null })),
    });
  } catch (error) {
    next(error);
  }
};

const getRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      res.status(404);
      throw new Error('Recipe not found');
    }

    res.json(formatRecipeResponse(recipe, { servings: null }));
  } catch (error) {
    next(error);
  }
};

const generateRecipes = async (req, res, next) => {
  try {
    const ingredients = normalizeList(req.body.ingredients || []);
    const dietaryPreferences = normalizeList(req.body.dietaryPreferences || []);
    const filters = req.body.filters || {};
    const servings = Number(req.body.servings) || null;

    const query = buildRecipeQuery({ ...filters, dietaryTags: dietaryPreferences });
    const recipes = await Recipe.find(query);

    const ranked = recipes
      .map((recipe) =>
        formatRecipeResponse(recipe, {
          servings,
          availableIngredients: ingredients,
        })
      )
      .map((recipe) => ({
        ...recipe,
        missingIngredients: recipe.missingIngredients || [],
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, req.body.limit || 6);

    res.json({
      ingredients,
      dietaryPreferences,
      count: ranked.length,
      recipes: ranked,
    });
  } catch (error) {
    next(error);
  }
};

const rateRecipe = async (req, res, next) => {
  try {
    const { userId, score } = req.body;
    if (!score || score < 1 || score > 5) {
      res.status(400);
      throw new Error('Score must be between 1 and 5');
    }

    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      res.status(404);
      throw new Error('Recipe not found');
    }

    const user = await ensureUser(userId);

    const ratingIndex = recipe.ratings.findIndex((entry) => entry.userId === user.externalId);
    if (ratingIndex > -1) {
      recipe.ratings[ratingIndex].score = score;
    } else {
      recipe.ratings.push({ userId: user.externalId, score });
    }

    await recipe.save();

    const ratedIndex = user.ratedRecipes.findIndex((entry) => entry.recipe.toString() === recipe.id);
    if (ratedIndex > -1) {
      user.ratedRecipes[ratedIndex].score = score;
    } else {
      user.ratedRecipes.push({ recipe: recipe.id, score });
    }
    await user.save();

    res.json({
      message: 'Rating saved',
      averageRating: recipe.averageRating,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listRecipes,
  getRecipe,
  generateRecipes,
  rateRecipe,
};

