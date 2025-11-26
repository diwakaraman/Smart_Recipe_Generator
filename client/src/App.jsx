import { useEffect, useMemo, useState } from 'react';
import { ChefHat, Loader2, Sparkles, Star, Timer } from 'lucide-react';
import {
  generateRecipes,
  fetchProfile,
  fetchFavorites,
  fetchSuggestions,
  updatePreferences,
  saveFavorite,
  rateRecipe,
} from './services/api';
import { dietaryOptions, difficultyOptions } from './data/referenceData';
import { IngredientInput } from './components/IngredientInput';
import { DietaryPicker } from './components/DietaryPicker';
import { FilterPanel } from './components/FilterPanel';
import { RecipeCard } from './components/RecipeCard';
import { SuggestionsRail } from './components/SuggestionsRail';
import { useUser } from './context/UserContext';

const defaultIngredients = ['chickpeas', 'tomato', 'spinach', 'garlic'];

const App = () => {
  const { userId } = useUser();
  const [ingredients, setIngredients] = useState(defaultIngredients);
  const [dietaryPreferences, setDietaryPreferences] = useState(['vegetarian']);
  const [filters, setFilters] = useState({
    difficulty: 'easy',
    maxCookTime: 30,
    servings: 2,
  });
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profile, setProfile] = useState(null);

  const hasResults = recipes.length > 0;

  const fetchInitialData = async () => {
    try {
      const [profileRes, favoritesRes, suggestionsRes] = await Promise.all([
        fetchProfile(userId),
        fetchFavorites(userId),
        fetchSuggestions(userId),
      ]);
      setProfile(profileRes);
      setDietaryPreferences(profileRes?.dietaryPreferences || []);
      setFavorites(favoritesRes.favorites || []);
      setSuggestions(suggestionsRes.suggestions || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        ingredients,
        dietaryPreferences,
        filters: {
          difficulty: filters.difficulty,
          maxCookTime: filters.maxCookTime,
        },
        servings: filters.servings,
        limit: 8,
      };

      const { recipes: generated } = await generateRecipes(payload);
      setRecipes(generated);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to generate recipes');
    } finally {
      setLoading(false);
    }
  };

  const handlePreferenceSave = async (nextPreferences) => {
    setDietaryPreferences(nextPreferences);
    try {
      await updatePreferences(userId, nextPreferences);
      await fetchInitialData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleFavoriteToggle = async (recipeId, isFavorite) => {
    try {
      const action = isFavorite ? 'remove' : 'add';
      const res = await saveFavorite(userId, recipeId, action);
      setFavorites(res.favorites);
      const suggestionsRes = await fetchSuggestions(userId);
      setSuggestions(suggestionsRes.suggestions || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRating = async (recipeId, score) => {
    try {
      await rateRecipe(recipeId, userId, score);
      setRecipes((prev) =>
        prev.map((recipe) => (recipe.id === recipeId ? { ...recipe, userScore: score } : recipe))
      );
      const suggestionsRes = await fetchSuggestions(userId);
      setSuggestions(suggestionsRes.suggestions || []);
    } catch (err) {
      console.error(err);
    }
  };

  const parsedFilters = useMemo(
    () => ({
      difficultyOptions,
      dietaryOptions,
    }),
    []
  );

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="tagline">
            <Sparkles size={18} /> AI-powered cooking companion
          </p>
          <h1>Smart Recipe Generator</h1>
          <p>
            Upload your ingredients, set dietary goals, and let our engine suggest chef-crafted
            recipes complete with nutrition, cooking time, and difficulty filters.
          </p>
        </div>
        <div className="hero-badge">
          <ChefHat size={32} />
          <div>
            <p>Ready in minutes</p>
            <span>
              <Timer size={14} /> Personalized meal plans
            </span>
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="controls-panel">
          <IngredientInput value={ingredients} onChange={setIngredients} />
          <DietaryPicker
            selected={dietaryPreferences}
            options={parsedFilters.dietaryOptions}
            onChange={handlePreferenceSave}
          />
          <FilterPanel filters={filters} onChange={setFilters} />
          <button className="primary" onClick={handleGenerate} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="spin" size={18} /> Generating
              </>
            ) : (
              'Generate Recipes'
            )}
          </button>
          {error && <p className="error">{error}</p>}
          <SuggestionsRail
            favorites={favorites}
            suggestions={suggestions}
            onFavoriteToggle={handleFavoriteToggle}
          />
        </section>

        <section className="results-panel">
          <div className="panel-head">
            <div>
              <p className="eyebrow">Suggested recipes</p>
              <h2>
                {hasResults ? `${recipes.length} results` : 'No recipes yet'}{' '}
                <span>based on your fridge</span>
              </h2>
            </div>
          </div>
          {!hasResults && !loading && (
            <div className="empty-state">
              <ChefHat size={48} />
              <p>Start by adding ingredients and hitting Generate.</p>
            </div>
          )}
          {loading && (
            <div className="empty-state">
              <Loader2 className="spin" size={32} />
              <p>Analyzing your pantry...</p>
            </div>
          )}
          <div className="recipes-grid">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavorite={favorites.some((fav) => fav.id === recipe.id)}
                onFavoriteToggle={() =>
                  handleFavoriteToggle(recipe.id, favorites.some((fav) => fav.id === recipe.id))
                }
                onRate={(score) => handleRating(recipe.id, score)}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p>Smart Recipe Generator</p>
          <small>Personalized cooking journeys powered by MERN.</small>
        </div>
        <div className="rating-pill">
          <Star size={16} />
          <span>{profile?.ratedRecipes || 0} ratings logged</span>
        </div>
      </footer>
    </div>
  );
};

export default App;

