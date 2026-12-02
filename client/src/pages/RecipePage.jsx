import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Comments from '../components/Comments';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';

function getRecipeFields(post) {
  if (!post) {
    return { servings: 1, minutes: 0, ingredients: [], instructions: '' };
  }

  return {
    servings: Number(post.servings) || 1,
    minutes: Number(post.minutes) || 0,
    ingredients: Array.isArray(post.ingredients) ? post.ingredients : [],
    instructions: post.instructions || post.content || '',
  };
}

function RecipePage({ posts, loading, currentUser, onRatingChange }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [checkedIndices, setCheckedIndices] = useState(new Set());
  const { user } = useAuth();
  const [ratingSaving, setRatingSaving] = useState(false);
  const [ratingError, setRatingError] = useState('');

  const post = posts.find((p) => p._id === id);
  const postId = post?._id;
  const userId = currentUser?.id || currentUser?._id;

  useEffect(() => {
    let cancelled = false;
    const loadChecklist = async () => {
      if (!postId) {
        setCheckedIndices(new Set());
        return;
      }

      try {
        const res = await fetch(`http://localhost:5000/api/checklists/${postId}`, {
          credentials: 'include',
        });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && Array.isArray(data.checkedIndices)) {
            setCheckedIndices(new Set(data.checkedIndices));
          }
        }
      } catch (err) {
        console.error('Failed to load checklist:', err);
      }
    };
    loadChecklist();
    return () => {
      cancelled = true;
    };
  }, [postId, userId]);

  if (loading) return <p>Loading recipe...</p>;
  if (!post) return <p>Recipe not found.</p>;

  const recipe = getRecipeFields(post);

  const persistChecked = async (nextSet) => {
    const arr = Array.from(nextSet);
    try {
      const res = await fetch(`http://localhost:5000/api/checklists/${postId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ checkedIndices: arr }),
      });
      if (!res.ok) {
        console.error('Checklist PUT failed:', res.status, await res.text());
      }
    } catch (err) {
      console.error('Network error saving checklist:', err);
    }
  };

  const toggleIngredient = (index) => {
    const next = new Set(checkedIndices);
    if (next.has(index)) {
      next.delete(index);
    } else {
      next.add(index);
    }
    setCheckedIndices(next);
    persistChecked(next);
  };

  const handleRate = async (value) => {
    setRatingSaving(true);
    setRatingError('');
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}/rating`, {
        method: value === null ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: value === null ? undefined : JSON.stringify({ value }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRatingError(data.error || 'Could not save your rating.');
        return;
      }
      onRatingChange?.(data);
    } catch (err) {
      console.error('Network error saving rating:', err);
      setRatingError('Could not save your rating.');
    } finally {
      setRatingSaving(false);
    }
  };

  const ratingAverage = Number(post.rating) || 0;
  const ratingCount = Number(post.ratingCount) || 0;

  const totalCount = recipe.ingredients.length;
  const checkedCount = recipe.ingredients.filter((_, i) => checkedIndices.has(i)).length;
  const hasInstructions = Array.isArray(post.instructions) && post.instructions.length > 0;

  return (
    <div className="recipe-page">
      <button onClick={() => navigate('/')}>Back</button>

      <h2>{post.title}</h2>

      <p className="recipe-meta">
        Servings: {recipe.servings} • Time: {recipe.minutes} min
      </p>

      <div className="recipe-rating">
        <div
          className="recipe-rating-average"
          aria-label={`Rated ${ratingAverage} out of 5 by ${ratingCount} people`}
        >
          <span>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= Math.round(ratingAverage) ? 'star filled' : 'star'}
              >
                ★
              </span>
            ))}
          </span>
          <span>
            {ratingCount > 0
              ? `${ratingAverage.toFixed(1)} · ${ratingCount} rating${ratingCount === 1 ? '' : 's'}`
              : 'No ratings yet'}
          </span>
        </div>

        {post.isOwner ? (
          <p className="recipe-rating-mine">You can't rate your own recipe.</p>
        ) : (
          <div className="recipe-rating-mine">
            <span>Your rating:</span>
            <StarRating
              value={post.myRating ?? null}
              onChange={handleRate}
              disabled={ratingSaving}
              readOnly={post.myRating != null}
            />
            {post.myRating && (
              <button type="button" onClick={() => handleRate(null)} disabled={ratingSaving}>
                Remove rating
              </button>
            )}
          </div>
        )}
        {ratingError && <p className="recipe-rating-error">{ratingError}</p>}
      </div>

      {post.image?.contentType && (
        <img
          src={`http://localhost:5000/api/posts/${post._id}/image`}
          alt={post.title}
          className="recipe-image"
        />
      )}

      {post.content && (
        <p style={{ whiteSpace: 'pre-wrap' }}>{post.content}</p>
      )}

      {totalCount > 0 && (
        <div className="ingredients-checklist">
          <h3>
            Ingredients ({checkedCount}/{totalCount} checked)
          </h3>
          <ul className="checklist-list">
            {recipe.ingredients.map((item, idx) => {
              const isChecked = checkedIndices.has(idx);
              const label = `${item.quantity || ''} ${item.name || ''}`.trim();
              return (
                <li key={idx} className="checklist-item">
                  <button
                    type="button"
                    onClick={() => toggleIngredient(idx)}
                    className={`checklist-toggle ${isChecked ? 'is-checked' : ''}`}
                  >
                    <span>
                      {isChecked ? '☑ ' : '☐ '}
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {hasInstructions && (
        <>
          <h3>Instructions</h3>
          <ol>
            {post.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </>
      )}

      <Comments
        key={post._id}
        postId={post._id}
        currentUsername={user?.username}
      />
    </div>
  );
}

export default RecipePage;
