import { Clock, Gauge } from 'lucide-react';

export const FilterPanel = ({ filters, onChange }) => {
  const updateFilter = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Filters</p>
          <h3>Chef controls</h3>
        </div>
        <Gauge size={18} />
      </div>
      <div className="filter-row">
        <label>
          Difficulty
          <select value={filters.difficulty} onChange={(e) => updateFilter('difficulty', e.target.value)}>
            <option value="">Any</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
        <label>
          Servings
          <input
            type="number"
            min="1"
            max="8"
            value={filters.servings}
            onChange={(e) => updateFilter('servings', Number(e.target.value))}
          />
        </label>
      </div>
      <label className="slider">
        <div className="slider-head">
          <Clock size={16} />
          <span>Max cook time: {filters.maxCookTime} mins</span>
        </div>
        <input
          type="range"
          min="10"
          max="90"
          step="5"
          value={filters.maxCookTime}
          onChange={(e) => updateFilter('maxCookTime', Number(e.target.value))}
        />
      </label>
    </div>
  );
};

