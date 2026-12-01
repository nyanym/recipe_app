# Recipe App

A full-stack recipe-sharing web application built with **React + Vite** on the frontend, **Express + Node.js** on the backend, and **MongoDB (Mongoose)** for persistence. Users can create accounts, publish recipes with structured ingredients, instructions, and cover images, search recipes by title and ingredients, track ingredients with persistent checklists, rate and bookmark recipes, comment, and customize their profiles.

---
## UML Diagrams

**Entity-Relationship Diagram**

<img width="1672" height="941" alt="ER Diagram" src="https://github.com/user-attachments/assets/5f5f40ea-fbcd-4d82-9856-69b96623793c" />

This Entity Relationship Diagram of our recipe app focuses on the relationship between the three core data objects of the user's profile, recipe posts, and recipe comments. You can see in this diagram that each of these objects have their own specific elements attributed to them, as well as a specific connection with each of the other objects. The profile object stores information about the user and has a 1-N cardinality with the recipe posts object, indicating one user can create multiple posts. It also has a 1-N cardinality with the comments object, indicating that one user can make multiple comments. The posts object contains information regarding a certain recipe a user has created, and the comments object just contains information about the user that typed it and the textual content. The posts object has a 1-N cardinality with the comments object because one post can have multiple comments.

**Sequence Diagram**

<img width="1303" height="1207" alt="Sequence Diagram" src="https://github.com/user-attachments/assets/b9cbf859-d147-431b-97e8-3eaecc700eb4" />

The Sequence Diagram of our recipe app highlights 2 main logical flows in our app, which include user registration, and recipe posting. The 4 objects that are interacting in this diagram are the user themselves, the client object, the server object, and the database object. In the user registration logic flow, the diagram highlights the various responses sent by the database and server if the user inputted either a valid or invalid username/password. Ultimately, if a valid set of information was inputted during signup, the user is redirected to the homepage, but during invalid input, an error message is shown. For the posting recipes flow, it also shows a very similar sequence of events. The completeness of all the fields in the recipe post page is checked, and the database and server respond accordingly. At the final outcome, if the recipe post succeeds, the user is redirected to the recipe feed, otherwise the respective error message is shown.

---
## Features

- **Session-Based Authentication:** Sign up, log in, log out, and persistent sessions backed by `bcryptjs`, `express-session`, and `connect-mongo` with `httpOnly` cookies and protected client routes (`ProtectedRoute`).
- **Recipe Publishing & Image Uploads:** Create and delete recipes with title word-count validation, description limits, servings/prep time, dynamic ingredient rows, step-by-step instructions, and optional image uploads stored via `multer`.
- **Server-Side Search:** Filter recipes on the backend by title keyword (`search`) and comma-separated required ingredients (`ingredient`).
- **Interactive Ingredient Checklists:** Per-user, per-recipe ingredient progress persisted to MongoDB (`Checklist` model) so users can check off ingredients while cooking.
- **5-Star Recipe Ratings:** Aggregate average rating and rating counts computed via MongoDB aggregation (`summarizeRatings`), enforcing one rating per user and preventing authors from rating their own recipes.
- **Saved Recipes & User Profiles:** Bookmark/save favorite recipes, view authored and saved recipes on your profile, and update display name, bio, and profile picture.
- **Comments:** View comments on recipes, post new comments when authenticated, and delete your own comments.

---

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (either a local MongoDB instance via MongoDB Community / Docker, or a MongoDB Atlas connection string)

---

## Running the App Locally

### 1. Clone the repository
```bash
git clone https://github.com/nyanym/recipe_app
cd recipe_app
```

### 2. Install dependencies
Install dependencies for the root workspace (`concurrently` + Playwright), server, and client in one command:
```bash
npm run install:all
```

### 3. Configure environment variables
Copy the example environment file into `server/.env`:
```bash
cp server/.env.example server/.env
```

Then open `server/.env` and update values if needed:
- `PORT`: Port for the Express server (defaults to `5000`; the React client expects `http://localhost:5000`).
- `MONGODB_URI`: Defaults to a local MongoDB instance (`mongodb://127.0.0.1:27017/recipe_app`), or replace with a MongoDB Atlas connection string.
- `SESSION_SECRET`: Replace with any random secret string for signing session cookies.

### 4. Start the app (Backend + Frontend in one command)

**Development mode (auto-reloads on file edits):**
```bash
npm run dev
```

Open `http://localhost:5173` in your browser, sign up for an account, and start using the app.

---

## Running End-to-End Tests

End-to-end tests are written with **Playwright** in `tests/`:
- `tests/auth.spec.js`: Verifies user signup, session persistence across page reload, logout, and login.
- `tests/recipes.spec.js`: Verifies signup, creating a recipe with ingredients and steps, persistence across reload, viewing the recipe detail page, deleting the recipe, and logging out.

1. On first run, install Playwright browsers if you haven't already:
   ```bash
   npx playwright install
   ```
2. Make sure the app is running (`npm run dev` in another terminal), then run the test suite from the repository root:
   ```bash
   npx playwright test
   ```
3. *(Optional)* View the HTML test report:
   ```bash
   npx playwright show-report
   ```

---

**How the components interact:**
- **Frontend (`client/`):** `AuthContext` verifies the active session on load via `GET /api/auth/me`. `ProtectedRoute` restricts authenticated routes (`/`, `/create-post`, `/profile`, `/profile/edit`, `/recipes/:id`) and redirects unauthenticated users to `/login`.
- **Backend (`server/`):** `express-session` stores session records in MongoDB (`sessions` collection) and issues an `httpOnly` cookie (`connect.sid`). Protected endpoints validate `req.session.userId` (directly or via `authMiddleware`), `multer` parses multipart image uploads into memory buffers, and `summarizeRatings` runs a MongoDB aggregation pipeline across `User.ratedPosts` to compute average star ratings.

**Data relationships:**
- Each **Post** references its creator (`author` -> `User._id`) and embeds `ingredients` (`{ quantity, name }`), ordered `instructions`, and optional binary `image` data.
- **User** stores bookmarks (`savedPosts` referencing `Post._id`) and ratings (`ratedPosts` entries `{ post, value }`), avoiding duplicate ratings per user/post.
- **Checklist** enforces a unique compound index on `{ user, post }` so each user maintains independent ingredient checkmarks per recipe.
- **Comment** references both `post` and `author` and caches `username` for fast comment rendering.

## Large AI Prompts

### Prompt: ok can you make the entire website look a lot better by ONLY editing the CSS files
### Response:
   Ran list all CSS files in client/src
   Analyzed index.css:L1-111
   Analyzed App.css:L1-199
   Analyzed Dashboard.css:L1-7
   Analyzed RecipeCard.css:L1-61
   Analyzed Comments.css:L1-36
   Analyzed SearchBar.css:L1-91
   Analyzed StarRating.css:L1-62
   Analyzed CreatePostPage.css:L1-80
   Analyzed Login.css:L1-29
   Analyzed ProfilePage.css:L1-51
   Analyzed Signup.css:L1-29
   Analyzed main.jsx:L1-17
   Analyzed SearchBar.jsx:L1-59
   Analyzed StarRating.jsx:L1-43
   Edited index.css
   Edited App.css
   Edited Dashboard.css
   Edited SearchBar.css
   Edited RecipeCard.css
   Edited Comments.css
   Edited StarRating.css
   Edited CreatePostPage.css
   Edited ProfilePage.css
   Edited Login.css
   Edited Signup.css
   Ran verify git status, client build, and lint

   I redesigned the entire app by editing **only CSS files** (`11` stylesheets, zero changes to `.jsx`, `.js`, or config files) using a cohesive warm culinary palette (cream canvas `#faf7f2`, espresso sidebar `#1c1917`, terracotta accent `#c2410c`, sage green `#15803d` for checked ingredients, and warm serif headings).

   ### CSS Files Updated
   - `client/src/index.css`: Defined shared `:root` design tokens (colors, shadows, radii, font stacks), base typography, link styling, and accessible `:focus-visible` outlines.
   - `client/src/App.css`:
     - Fixed horizontal overflow (`width: 100%`), made `.sidebar` sticky full-height, reset unstyled `.nav-item` `<button>` backgrounds/borders, pinned `.sidebar-footer` to the bottom, and styled the Log Out button.
     - Replaced the rigid 3-column `.feed-card` with a responsive `repeat(auto-fill, minmax(275px, 1fr))` grid and styled empty-state messages.
     - Added full styling for previously unstyled views: **Recipe Detail** (`.recipe-page`, back pill button, `.recipe-meta` badge, rounded cover image, interactive `.checklist-toggle` rows with sage `.is-checked` state, and instruction step cards) and **Edit Profile** (`.main-content > div:not([class])`).
   - `client/src/pages/Dashboard.css` & `client/src/components/SearchBar.css`: Styled the search bar header into an elevated card with responsive wrapping and matching terracotta focus rings/buttons.
   - `client/src/components/RecipeCard.css`: Removed the harsh black image border, added hover card lift & subtle image zoom, added an empty-cover fallback (`🍽️`), and styled the previously unstyled `.save-btn` and `.delete-btn` buttons.
   - `client/src/components/StarRating.css` & `client/src/components/Comments.css`: Boxed the rating summary with hover star scaling and a styled "Remove rating" pill; converted comments into warm cards with styled delete buttons, input focus rings, and alert-style `.error` banners.
   - `client/src/pages/CreatePostPage.css`: Centered the recipe creation form in an elevated card with styled secondary `+ Add ingredient` / `+ Add step` buttons, soft red `.error-message` banners, and cleaner spacing.
   - `client/src/pages/ProfilePage.css`: Fixed the cramped nested grids (`repeat(auto-fill, minmax(210px, 1fr))`), stacked columns cleanly on narrower viewports (`< 980px`), styled the "Edit Profile" button, and softened the avatar frame with a `👨‍🍳` fallback when empty.
   - `client/src/pages/Login.css` & `client/src/pages/Signup.css`: Added subtle warm radial-gradient backdrops, centered elevated white form cards, styled error boxes, and matched primary CTA buttons.

   ### Verification
   - `git status --short`: Confirmed only the 11 `.css` files in `client/src/` were modified.
   - `npm run build --prefix client`: Succeeded (`vite build` in `344ms`, `dist/assets/index-CNdcjzee.css 23.71 kB`).
   - `npm run lint --prefix client`: Exited `0` (`0 errors`, 7 pre-existing JS warnings).
### Reflection: Professor mentioned he didn't care if all of the CSS files were AI generated so I went ahead and did that
