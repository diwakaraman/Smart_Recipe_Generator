import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const generateRecipes = async (payload) => {
  const { data } = await client.post('/recipes/generate', payload);
  return data;
};

export const fetchProfile = async (userId) => {
  const { data } = await client.get(`/users/${userId}/profile`);
  return data;
};

export const fetchFavorites = async (userId) => {
  const { data } = await client.get(`/users/${userId}/favorites`);
  return data;
};

export const fetchSuggestions = async (userId) => {
  const { data } = await client.get(`/users/${userId}/suggestions`);
  return data;
};

export const updatePreferences = async (userId, dietaryPreferences) => {
  const { data } = await client.post(`/users/${userId}/preferences`, { dietaryPreferences });
  return data;
};

export const saveFavorite = async (userId, recipeId, action = 'add') => {
  const { data } = await client.post(`/users/${userId}/favorites`, { recipeId, action });
  return data;
};

export const rateRecipe = async (recipeId, userId, score) => {
  const { data } = await client.post(`/recipes/${recipeId}/rate`, { userId, score });
  return data;
};

