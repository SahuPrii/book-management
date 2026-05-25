# 📚 Bibliotheca — Book Management System

A modern, full-featured Book Management System built with React + Vite. Supports complete CRUD operations via REST API with offline fallback.

## ✨ Features

- **View** all books in a responsive grid layout
- **Add** new books with a clean modal form
- **Edit** existing book entries inline
- **Delete** books with a confirmation prompt
- **Search** by title or author (live filtering)
- **Filter** by genre (dropdown)
- **API Integration** with MockAPI + localStorage fallback for offline use
- **Loading & error states** handled gracefully
- **Toast notifications** for all user actions
- Responsive design with a dark editorial aesthetic

## 🛠 Tech Stack

- **React 18** + **Vite**
- **Axios** for HTTP requests
- **MockAPI** as the hosted REST API
- **react-hot-toast** for notifications
- **lucide-react** for icons
- **CSS Modules** for scoped styling
- Google Fonts (Playfair Display + DM Sans)

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/book-management.git
cd book-management

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🌐 API Configuration

The app uses [MockAPI](https://mockapi.io) as its backend. The endpoint is configured in `src/api.js`:

```js
const BASE_URL = 'https://6840eb8d1f1e5336a4603c4c.mockapi.io/api/v1';
```

**Data shape for each book:**
```json
{
  "id": "1",
  "title": "Dune",
  "author": "Frank Herbert",
  "genre": "Science Fiction",
  "year": 1965,
  "description": "An epic saga set on a desert planet."
}
```

### Offline Mode
If the API is unavailable, the app automatically falls back to `localStorage` with seed data — all CRUD operations continue to work locally.

## 📁 Project Structure

```
src/
├── api.js                  # Axios instance + book API calls
├── main.jsx                # Entry point
├── App.jsx                 # Root component with state management
├── index.css               # Global styles + CSS variables
├── hooks/
│   └── useBooks.js         # Custom hook for all book CRUD logic
└── components/
    ├── Header.jsx/.module.css       # App header
    ├── SearchBar.jsx/.module.css    # Search input + genre filter + add button
    ├── BookGrid.jsx/.module.css     # Responsive grid + loading/empty states
    ├── BookCard.jsx/.module.css     # Individual book card
    └── BookModal.jsx/.module.css    # Add/Edit modal with validation
```

## 📦 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag the `dist/` folder to Netlify's dashboard, or:
netlify deploy --prod --dir=dist
```

## 🔧 To Use Your Own MockAPI

1. Go to [mockapi.io](https://mockapi.io) and create a free account
2. Create a new project
3. Add a resource called `books` with fields: `title`, `author`, `genre`, `year`, `description`
4. Copy your endpoint URL and update `BASE_URL` in `src/api.js`
