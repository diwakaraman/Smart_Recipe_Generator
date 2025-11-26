const express = require('express');
const {
  updatePreferences,
  updateFavorite,
  getFavorites,
  getSuggestions,
  getProfile,
} = require('../controllers/userController');

const router = express.Router();

router.get('/:userId/profile', getProfile);
router.post('/:userId/preferences', updatePreferences);
router.post('/:userId/favorites', updateFavorite);
router.get('/:userId/favorites', getFavorites);
router.get('/:userId/suggestions', getSuggestions);

module.exports = router;

