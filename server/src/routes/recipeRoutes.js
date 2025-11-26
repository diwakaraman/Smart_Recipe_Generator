const express = require('express');
const {
  listRecipes,
  getRecipe,
  generateRecipes,
  rateRecipe,
} = require('../controllers/recipeController');

const router = express.Router();

router.get('/', listRecipes);
router.get('/:id', getRecipe);
router.post('/generate', generateRecipes);
router.post('/:id/rate', rateRecipe);

module.exports = router;

