# Collector's Hub

A responsive React web application designed for collectors to discover collectible items, interact with the collector community, and manage their personal collection.

## Live Demo

Add your deployed application URL here.

## Demo Video

Add your demo video URL here.

## GitHub Repository

Add your GitHub repository URL here.

---

## Overview

Collector's Hub is a marketplace and community platform concept for collectors.

The application provides three main modules:

- Marketplace
- Community Feed
- My Collection

The goal was to build a clean, responsive and production-oriented React application with reusable components, intuitive interactions and thoughtful handling of real-world UI states.

---

## Features

### Marketplace

Users can:

- Browse collectible listings
- Search collectibles by title
- Filter by category
- Filter by condition
- Sort by newest
- Sort by price from low to high
- Sort by price from high to low
- View product details
- Add products to their collection
- Add products to their wishlist
- Receive feedback when an item is already present

### Community

Users can:

- Browse community posts
- Search posts
- Filter posts by category
- Like posts
- Save posts
- Open post details

### My Collection

Three default collections are available:

- Owned
- Wishlist
- Selling

Users can:

- Search collection items
- Filter items
- Sort items
- Remove items
- Move items between collections
- View estimated item value
- View date added

---

## Additional Features

The following additional features were implemented:

- Responsive desktop, tablet and mobile layouts
- Dark mode
- Local Storage persistence
- Grid/List collection view
- Toast notifications
- Loading states
- Empty states
- Error-state UI
- Duplicate item prevention
- Missing image fallback
- Lazy-loaded product images
- URL-based Marketplace filters
- Browser back/forward filter persistence
- Accessible button labels
- Responsive navigation
- Product hover interactions

---

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- React Router
- CSS

### Icons

- Lucide React

### State Management

React Context API was used for collection state.

### Persistence

Browser Local Storage is used to persist:

- Collection items
- Wishlist items
- Theme preference

---

## Project Structure

```text
collectors-hub/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── PostCard.tsx
│   │   ├── EmptyState.tsx
│   │   └── LoadingState.tsx
│   │
│   ├── context/
│   │   ├── CollectionContext.tsx
│   │   └── ToastContext.tsx
│   │
│   ├── data/
│   │   ├── products.ts
│   │   └── posts.ts
│   │
│   ├── pages/
│   │   ├── Marketplace.tsx
│   │   ├── Community.tsx
│   │   ├── Collection.tsx
│   │   ├── ProductDetails.tsx
│   │   └── PostDetails.tsx
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── utils/
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html