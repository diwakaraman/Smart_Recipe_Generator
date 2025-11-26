import { Salad } from 'lucide-react';

export const DietaryPicker = ({ selected = [], options = [], onChange }) => {
  const toggle = (value) => {
    if (selected.includes(value)) {
      onChange(selected.filter((item) => item !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div className="card">
      <div className="card-head">
        <div>
          <p className="eyebrow">Dietary preferences</p>
          <h3>Tailor every plate</h3>
        </div>
        <Salad size={20} />
      </div>
      <div className="options-grid">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`option ${selected.includes(option.value) ? 'active' : ''}`}
            onClick={() => toggle(option.value)}
          >
            <span>{option.label}</span>
            <small>{option.description}</small>
          </button>
        ))}
      </div>
    </div>
  );
};

