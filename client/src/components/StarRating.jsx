import { useState } from 'react';
import './StarRating.css';

/*
// [Gen AI Use] ChatGPT Prompt:
Write a React component StarRating that shows 5 clickable stars for rating a post.
It should have these properties:
- value: the current rating (1 to 5, or null if not rated)
- onChange(star): called with 1 to 5 when a star is clicked

Hovering over a star fills it and the stars before it.
You shouldn't be able to pick a star if you have already rated once. 
Moving the mouse away should show value again.

// [Gen AI Use] LLM Response Start
const MAX_STARS = 5;

// Clickable 5 star picker
function StarRating({ value, onChange, disabled = false, readOnly = false }) {
  const [hover, setHover] = useState(0);
  const shown = (readOnly ? 0 : hover) || value || 0;

  return (
    <div
      className="star-rating"
      role="radiogroup"
      aria-label="Your rating"
      aria-readonly={readOnly}
      onMouseLeave={() => setHover(0)}
    >
      {Array.from({ length: MAX_STARS }, (_, i) => {
        const star = i + 1;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            className={`star-btn${star <= shown ? ' filled' : ''}${readOnly ? ' read-only' : ''}`}
            disabled={disabled || readOnly}
            onMouseEnter={() => setHover(star)}
            onFocus={() => setHover(star)}
            onBlur={() => setHover(0)}
            onClick={() => onChange(star)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
// [Gen AI Use] LLM Response End

// [Gen AI Use] Reflection: 
Used it as is. I was unfamiliar with all the different properties for buttons, 
which I wanted to use for the rating feature. 
I thought the way the Gen AI designed the star buttons was good.
From this, I learnt more about the different options for how I can have a component operate in the UI,
including changing when being hovered over. 
*/

const MAX_STARS = 5;

// Clickable 5 star picker
function StarRating({ value, onChange, disabled = false, readOnly = false }) {
  const [hover, setHover] = useState(0);
  const shown = (readOnly ? 0 : hover) || value || 0;

  return (
    <div
      className="star-rating"
      role="radiogroup"
      aria-label="Your rating"
      aria-readonly={readOnly}
      onMouseLeave={() => setHover(0)}
    >
      {Array.from({ length: MAX_STARS }, (_, i) => {
        const star = i + 1;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            className={`star-btn${star <= shown ? ' filled' : ''}${readOnly ? ' read-only' : ''}`}
            disabled={disabled || readOnly}
            onMouseEnter={() => setHover(star)}
            onFocus={() => setHover(star)}
            onBlur={() => setHover(0)}
            onClick={() => onChange(star)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}

export default StarRating;
