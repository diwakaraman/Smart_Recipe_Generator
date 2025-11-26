import { Flame, Heart, HeartOff, Leaf, Sparkles, Star } from 'lucide-react';

export const RecipeCard = ({ recipe, isFavorite, onFavoriteToggle, onRate }) => {
  const ratingStars = [1, 2, 3, 4, 5];

  return (
    <article className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <div className="card-body">
        <div className="card-row">
          <div>
            <p className="eyebrow">{recipe.cuisine}</p>
            <h3>{recipe.title}</h3>
          </div>
          <button className="icon-btn" type="button" onClick={onFavoriteToggle}>
            {isFavorite ? <HeartOff size={18} /> : <Heart size={18} />}
          </button>
        </div>
        <p className="description">{recipe.description}</p>
        <div className="meta">
          <span>
            <Flame size={14} /> {recipe.nutrition?.calories} kcal
          </span>
          <span>
            <Sparkles size={14} /> {recipe.difficulty}
          </span>
          <span>
            <Leaf size={14} /> {recipe.cookTime} mins
          </span>
        </div>
        <div className="nutrition">
          <span>P {recipe.nutrition?.protein}g</span>
          <span>C {recipe.nutrition?.carbs}g</span>
          <span>F {recipe.nutrition?.fat}g</span>
        </div>
        <div className="steps">
          <p>Steps</p>
          <ol>
            {recipe.steps.slice(0, 3).map((step, index) => (
              <li key={step}>
                <span>{index + 1}.</span> {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="dietary-tags">
          {recipe.dietaryTags?.map((tag) => (
            <span key={tag} className="badge">
              {tag}
            </span>
          ))}
        </div>
        <div className="rating">
          {ratingStars.map((star) => (
            <button key={star} type="button" className="icon-btn" onClick={() => onRate(star)}>
              <Star size={16} className={recipe.userScore >= star ? 'active' : ''} />
            </button>
          ))}
          <span className="avg">
            Avg {recipe.averageRating || 'N/A'} · Missing {recipe.missingIngredients?.length || 0}
          </span>
        </div>
      </div>
    </article>
  );
};

