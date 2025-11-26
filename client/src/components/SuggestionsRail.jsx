import { Bookmark } from 'lucide-react';

export const SuggestionsRail = ({ favorites = [], suggestions = [], onFavoriteToggle }) => (
  <div className="card">
    <div className="card-head">
      <div>
        <p className="eyebrow">For you</p>
        <h3>Based on ratings</h3>
      </div>
      <Bookmark size={18} />
    </div>
    <div className="rail">
      {suggestions.length === 0 && <p className="helper">Rate recipes to unlock smart picks.</p>}
      {suggestions.map((recipe) => {
        const isFavorite = favorites.some((fav) => fav.id === recipe.id);
        return (
          <article key={recipe.id} className="rail-card">
            <img src={recipe.image} alt={recipe.title} />
            <div>
              <p>{recipe.title}</p>
              <small>{recipe.cuisine}</small>
            </div>
            <button type="button" className="ghost small" onClick={() => onFavoriteToggle(recipe.id, isFavorite)}>
              {isFavorite ? 'Saved' : 'Save'}
            </button>
          </article>
        );
      })}
    </div>
  </div>
);

