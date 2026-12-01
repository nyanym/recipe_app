import './ProfilePage.css';
import RecipeCard from '../components/RecipeCard';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';

function ProfilePage({ posts = [], loading, onDeletePost, onSavePost }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { username } = useParams();
  const isMyProfile = !username
  const [otherUser, setOtherUser] = useState(null);

  useEffect(() => {
    if (!isMyProfile) {
      fetch(`http://localhost:5000/api/auth/users/${username}`)
        .then((response) => response.json())
        .then((data) => setOtherUser(data.user));
      }
    }, [username, isMyProfile]);
  
  const profileUser = isMyProfile ? user : otherUser;

  if (!profileUser) {
    return <p>Profile not found.</p>;
  }
  const recipes = posts.filter(post => post.author.username === profileUser.username);
  const savedPosts = posts.filter((post) => post.isSaved);

  return (
    <div className="profile-wrapper">

      <div className="profile-main">
        <div className="profile-avatar">
          {profileUser?.profilePic?.contentType && (
            <img
              src={`http://localhost:5000/api/auth/${profileUser._id || profileUser.id}/profile-pic`}
              alt={profileUser.username}
            />
          )}
        </div>

        <h2>{profileUser.displayName || profileUser.username}</h2>
        <p className="profile-username">@{profileUser.username}</p>
        <p>{profileUser.bio}</p>
        {isMyProfile && (
          <button onClick={() => navigate('/profile/edit')}>Edit Profile</button>
        )}

        <h3 className="profile-section-title">Recipes</h3>
        <div className="profile-recipes">
          {recipes.map((post) => (
            <RecipeCard
              key={post._id}
              id={post._id}
              title={post.title}
              content={post.content}
              hasImage={Boolean(post.image?.contentType)}
              author={post.author}
              rating={post.rating}
              ratingCount={post.ratingCount}
              likes={post.likes}
              isOwner={post.isOwner}
              isSaved={post.isSaved}
              onDelete={onDeletePost}
              onSaveRecipe={onSavePost}
            />
          ))}
        </div>
      </div>

      {/* Saved Recipes */}
      {isMyProfile && (
      <div className="profile-saved">
        <h2>Saved Recipes</h2>
        {loading ? (
          <p>Loading saved recipes...</p>
        ) : savedPosts.length === 0 ? (
          <p>You haven't saved any recipes yet.</p>
        ) : (
          <div className="saved-recipes">
            {savedPosts.map((post) => (
              <RecipeCard
                key={post._id}
                id={post._id}
                title={post.title}
                content={post.content}
                hasImage={Boolean(post.image?.contentType)}
                author={post.author}
                rating={post.rating}
                ratingCount={post.ratingCount}
                likes={post.likes}
                isOwner={post.isOwner}
                isSaved={post.isSaved}
                onDelete={onDeletePost}
                onSaveRecipe={onSavePost}
              />
            ))}
          </div>
        )}
      </div>
      )}
    </div>
  );
}

export default ProfilePage;