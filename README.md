# BusinessBlog - React Business Blog Application

A modern, responsive business blog built with React, Vite, Tailwind CSS, React Router, and React Spinners.

## Features

- **Multi-page Application**: Home, Blog, and Contact pages with Layout component
- **Responsive Design**: Mobile-first approach with Tailwind CSS v4
- **Loading States**: Beautiful spinners from react-spinners on each page
- **Search & Filter**: Real-time article search and category filtering
- **Modern UI**: Clean, professional design with smooth animations
- **Form Handling**: Contact form with validation and loading states

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- React Router 7
- React Spinners (BeatLoader, CircleLoader, BounceLoader, ClipLoader)
- Lucide React Icons

## Installation

```bash
# Navigate to project
cd react_business_blog

# Install dependencies
npm install

# Run development server
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx       # Main layout wrapper
│   ├── Navbar.jsx       # Navigation component
│   ├── Footer.jsx       # Footer component
│   ├── BusinessCard.jsx # Business profile card
│   ├── BlogCard.jsx     # Blog article card
│   └── SearchBar.jsx    # Search input component
├── pages/
│   ├── Home.jsx         # Landing page
│   ├── Blog.jsx         # Article listing page
│   └── Contact.jsx      # Contact form page
├── data/
│   ├── blogs.json       # Blog articles data
│   └── businesses.json  # Business profiles data
├── App.jsx              # Main app with routes
└── main.jsx             # Entry point
```

## React Spinners Usage

Each page uses a different spinner type from react-spinners:

| Page | Spinner Type | Purpose |
|------|-------------|---------|
| Home | `BeatLoader` | Page load simulation (1.5s) |
| Blog | `CircleLoader` | Page load simulation (1.2s) |
| Contact | `BounceLoader` | Page load simulation (1s) |
| Contact | `ClipLoader` | Form submission button |

### Spinner Props

All spinners accept these props:
- `color` - Spinner color (e.g., "#2563eb")
- `size` - Size in pixels (number)
- `loading` - Boolean to show/hide
- `speedMultiplier` - Animation speed multiplier

## Pages

### Home
- Hero section with gradient background
- Featured stories (horizontal cards)
- Featured businesses showcase
- Top performers grid
- Newsletter subscription CTA

### Blog
- Search functionality with SearchBar component
- Category filter pills
- Article grid layout (4 columns on desktop)
- "No results" state with clear filters button
- Results counter

### Contact
- Contact information sidebar
- Contact form with validation
- Form submission with ClipLoader
- Success message animation
- Map placeholder section

## Data Files

### blogs.json
Contains 8 sample articles with:
- id, title, excerpt, category
- author, authorRole, readTime, date
- image URL, featured boolean

### businesses.json
Contains 6 sample businesses with:
- id, name, category, description
- revenue, employees, location
- image URL, featured boolean

## Customization

### Colors
Primary colors defined in Tailwind classes:
- Primary: `blue-600`, `blue-700`
- Accent: `purple-600`
- Success: `green-600`
- Background: `gray-50`, `white`

### Adding Content
Edit `src/data/blogs.json` or `src/data/businesses.json` to add new content.

## License

MIT
