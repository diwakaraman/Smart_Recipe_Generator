import { useState } from 'react';
import { Camera, Plus, X } from 'lucide-react';

export const IngredientInput = ({ value = [], onChange }) => {
  const [input, setInput] = useState('');

  const addIngredient = () => {
    if (!input.trim()) return;
    const next = Array.from(new Set([...value, input.trim().toLowerCase()]));
    onChange(next);
    setInput('');
  };

  const removeIngredient = (ingredient) => {
    onChange(value.filter((item) => item !== ingredient));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addIngredient();
    }
  };

  return (
    <div className="card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Ingredients</p>
          <h3>What&apos;s in your kitchen?</h3>
        </div>
        <button className="ghost small" type="button">
          <Camera size={16} />
          Upload photo
        </button>
      </div>
      <div className="chip-input">
        {value.map((ingredient) => (
          <span key={ingredient} className="chip">
            {ingredient}
            <button type="button" onClick={() => removeIngredient(ingredient)}>
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. spinach"
        />
        <button className="icon-btn" type="button" onClick={addIngredient}>
          <Plus size={16} />
        </button>
      </div>
      <p className="helper">Tip: Add pantry staples like oil, salt, and pepper automatically.</p>
    </div>
  );
};

