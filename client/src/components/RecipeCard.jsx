import './RecipeCard.css';

// Added by Satvik
// import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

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
