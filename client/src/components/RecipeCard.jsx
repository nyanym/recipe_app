import './RecipeCard.css';

// Added by Satvik
// import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

/*
// [GenAI Use] Prompt: make the cards match this design with a cover image, recipe name, author, and a rating
// [GenAI Use] LLM Response Start

import './RecipeCard.css';

const MAX_STARS = 5;
const formatCount = new Intl.NumberFormat('en', { notation: 'compact' }).format;

function RecipeCard({ title, author, imageUrl, rating, likes }) {
  const filledStars = Math.round(rating);

  return (
    <div className="recipe-card">
      <div className="recipe-card-cover">
        {imageUrl
          ? <img src={imageUrl} alt={title} />
          : <span className="recipe-card-placeholder">🍳</span>}
      </div>

      <p className="recipe-card-title">
        <strong>{title}</strong> by {author}
      </p>

      <div className="recipe-card-meta">
        <span className="recipe-card-stars" aria-label={`${rating} out of ${MAX_STARS} stars`}>
          {Array.from({ length: MAX_STARS }, (_, i) => (
            <span key={i} className={i < filledStars ? 'star filled' : 'star'}>★</span>
          ))}
        </span>
        <span className="recipe-card-likes">👍 {formatCount(likes)}</span>
      </div>
    </div>
  );
}

export default RecipeCard;

// [GenAI Use] LLM Response End
// [GenAI Use] Reflection: I honestly didnt know how to start the project and just wanted to see how something was built
// which was why I ran this prompt. After looking over the code I really tried to break down how each code translate
// to how the card looked visually. Using my knowledge learned in class, I realized that I know a lot of the features used 
// and will try to build upon this knowledge.
*/
const MAX_STARS = 5;
const formatCount = new Intl.NumberFormat('en', { notation: 'compact' }).format;

function RecipeCard({ id, title, author, hasImage, rating = 0, ratingCount, likes, onDelete, onSaveRecipe, isSaved, isOwner}) {
  const filledStars = Math.round(rating);

  const navigate = useNavigate();
  const openRecipe = () => navigate(`/recipes/${id}`);

  return (
    <div className="recipe-card" onClick={openRecipe}>
      <div className="recipe-card-cover">
        {hasImage && (
          <img
            src={`http://localhost:5000/api/posts/${id}/image`}
            alt={title}
            className="recipe-image"
          />
        )}
      </div>

      {/* Modifyed by Satvik */}
      {/*[GenAI Use] Prompt: Make it so the author button stops leading to the recipe when i try to open the profile
      [GenAI Use] LLM Response Start*/}
      <p className="recipe-card-title">
        <strong>{title}</strong> by {' '}
        <span 
          className="recipe-author" 
          onClick={(e) => {e.stopPropagation();
          navigate(`/profile/users/${author?.username}`);}}
        >
          {author?.username || 'Unknown'}
        </span>
      </p>
      {/* [GenAI Use] LLM Response End
      [GenAI Use] Reflection: After looking at the AI's fix I realized that the problem was that the recipe card
      was also a button leading somewhere. I now know that stopPropagation makes it so only this button is clicked 
      and not the parent */}

      <div className="recipe-card-meta">
        <span className="recipe-card-stars" aria-label={`${rating} out of ${MAX_STARS} stars`}>
          {Array.from({ length: MAX_STARS }, (_, i) => (
            <span key={i} className={i < filledStars ? 'star filled' : 'star'}>★</span>
          ))}
        </span>
        {ratingCount !== undefined && (
          <span className="recipe-card-rating-count">
            {ratingCount > 0 ? `${rating.toFixed(1)} (${ratingCount})` : 'No ratings'}
          </span>
        )}
      </div>

      {isOwner &&
      (<button onClick={(e) => {e.stopPropagation(); onDelete(id);}} 
        className="delete-btn">
        Delete
      </button>)}

      <button onClick={(e) => {e.stopPropagation(); onSaveRecipe(id);}} 
        className='save-btn'>
        {isSaved ? 'Saved ★' : 'Save ☆'}
      </button>

    </div>
  );
}

export default RecipeCard;