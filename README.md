# Recipe App

A full-stack recipe-sharing web application built with **React + Vite** on the frontend, **Express + Node.js** on the backend, and **MongoDB (Mongoose)** for persistence. Users can create accounts, publish recipes with structured ingredients, instructions, and cover images, search recipes by title and ingredients, track ingredients with persistent checklists, rate and bookmark recipes, comment, and customize their profiles.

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

**Production-preview mode (build once and run without file watchers):**
```bash
npm run build
npm start
```

Both modes launch:
- **Backend API:** `http://localhost:5000` (health check at `http://localhost:5000/api/health`)
- **Frontend UI:** `http://localhost:5173`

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