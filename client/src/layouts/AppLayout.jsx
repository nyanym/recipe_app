/*

// [GenAI Use] Prompt:

export default function AppLayout({ user, onLogout, onCreatePost }) {
  return (
    <div className="app-container">
      <Sidebar user={user} onLogout={onLogout} onCreatePost={onCreatePost} />
      <main className="main-content">
            THE PAGE
      </main>
    </div>
  );
}

I have this sidebar that should be with every page that the website switches to, how can I make it so that I don't have to put sidebar into every page?

// [GenAI Use] LLM Response Start

The standard way to do this in React is to turn `AppLayout` into a **wrapper component** (using `children` or React Router's `<Outlet/>`) and apply it once at the router level instead of inside every page.

How you set this up depends on how you are handling navigation:

### 1. Using React Router (Most Common)

If you use `react-router-dom`, replace `THE PAGE` with React Router's `<Outlet/>` component. The `<Outlet/>` acts as a placeholder where the router injects whatever page matches the current URL.

**Step 1: Update `AppLayout.jsx**`

```jsx
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout({ user, onLogout, onCreatePost }) {
  return (
    <div className="app-container">
      <Sidebar user={user} onLogout={onLogout} onCreatePost={onCreatePost} />
      <main className="main-content">
        <Outlet /> {/* Your pages will automatically render here * /}
      </main>
    </div>
  );
}

```

**Step 2: Wrap your routes in `App.jsx**`
Nest all pages that need the sidebar inside a parent `<Route>` that renders `AppLayout`.

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './AppLayout';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  // ... your user state and handlers

  return (
    <BrowserRouter>
      <Routes>
        {/* Pages WITH the Sidebar * /}
        <Route element={<AppLayout user={user} onLogout={onLogout} onCreatePost={onCreatePost} />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Pages WITHOUT the Sidebar (like Login) * /}
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

```

*Bonus benefit:* Because `AppLayout` stays mounted while only the `<Outlet/>` changes, your sidebar won't flicker, reset its scroll position, or re-render unnecessarily when switching pages.

---

### 2. Using Standard React `children` (No Router / State-based switching)

If you aren't using React Router (or you prefer wrapping components manually), pass `children` as a prop to `AppLayout`.

**Step 1: Update `AppLayout.jsx**`

```jsx
import Sidebar from './Sidebar';

export default function AppLayout({ user, onLogout, onCreatePost, children }) {
  return (
    <div className="app-container">
      <Sidebar user={user} onLogout={onLogout} onCreatePost={onCreatePost} />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

```

**Step 2: Wrap your active page in `App.jsx**`

```jsx
export default function App() {
  // ... your state and handlers

  return (
    <AppLayout user={user} onLogout={onLogout} onCreatePost={onCreatePost}>
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'profile' && <ProfilePage />}
    </AppLayout>
  );
}

```

### 3. Using Next.js (App Router)

If you are using Next.js (`app/` directory), create a `layout.js` file inside `app/` (or a route group like `app/(dashboard)/layout.js`). Next.js automatically wraps every `page.js` inside that folder with the layout:

```jsx
// app/layout.jsx
import Sidebar from '@/components/Sidebar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}


// [GenAI Use] LLM Response END

// [GenAI Use] Reflection: I can use <Outlet /> from react-router-dom as a placeholder so the Sidebar can be used without
    having to repeat it on every page

*/

import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function AppLayout({ user, onLogout, onCreatePost }) {
  return (
    <div className="app-container">
      <Sidebar user={user} onLogout={onLogout} onCreatePost={onCreatePost} />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}