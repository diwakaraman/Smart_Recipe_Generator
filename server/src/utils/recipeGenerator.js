const cloneRecipe = (recipeDoc) => {
  const recipe = recipeDoc.toObject ? recipeDoc.toObject() : { ...recipeDoc };
  recipe.id = recipe._id?.toString();
  delete recipe._id;
  delete recipe.__v;
  return recipe;
};

const normalizeList = (values = []) =>
  values
    .filter(Boolean)
    .map((value) => value.toString().trim().toLowerCase())
    .filter(Boolean);

const scaleServings = (recipe, requestedServings) => {
  if (!requestedServings || !recipe.baseServings || requestedServings === recipe.baseServings) {
    return recipe;
  }

  const ratio = Number((requestedServings / recipe.baseServings).toFixed(2));
  const scaledRecipe = { ...recipe, baseServings: requestedServings };

  scaledRecipe.ingredients = recipe.ingredients.map((item) => {
    const scaledQuantity = item.quantity.replace(/([\d./]+)/, (match) => {
      try {
        // eslint-disable-next-line no-eval
        const numeric = eval(match); // handles fractions like 1/2
        return (numeric * ratio).toFixed(2);
      } catch (_err) {
        return match;
      }
    });
    return { ...item, quantity: scaledQuantity };
  });

  if (recipe.nutrition) {
    scaledRecipe.nutrition = Object.entries(recipe.nutrition).reduce((acc, [key, value]) => {
      acc[key] = Number((value * ratio).toFixed(1));
      return acc;
    }, {});
  }

  return scaledRecipe;
};

const scoreRecipeMatch = (recipe, availableIngredients) => {
  const ingredientNames = normalizeList(recipe.ingredients.map((item) => item.name));
  if (!ingredientNames.length) return { score: 0, missing: [] };

  const matches = ingredientNames.filter((name) => availableIngredients.includes(name));
  const missing = ingredientNames.filter((name) => !availableIngredients.includes(name));
  const coverage = matches.length / ingredientNames.length;
  const score = Number((coverage * 0.7 + (matches.length ? 0.3 : 0)).toFixed(3));

  return { score, missing };
};

const formatRecipeResponse = (recipeDoc, { servings, availableIngredients = [] }) => {
  const recipe = scaleServings(cloneRecipe(recipeDoc), servings);
  const { score, missing } = scoreRecipeMatch(recipeDoc, availableIngredients);

  return {
    ...recipe,
    score,
    missingIngredients: missing,
    availableMatchCount: recipe.ingredients.length - missing.length,
    averageRating: recipeDoc.averageRating ?? null,
  };
};

module.exports = {
  normalizeList,
  scoreRecipeMatch,
  formatRecipeResponse,
};

