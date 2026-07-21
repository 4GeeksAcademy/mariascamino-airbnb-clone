# Design Specification: Airbnb UI Clone

## 📱 Viewport & Layout Strategy
- **Mobile-first approach:** Primary design optimized for a 375px mobile viewport.
- **Responsive scaling:** Layouts adjust smoothly for tablet and desktop breakpoints at 768px and above.
- **Styling constraints:** Pure Tailwind CSS utility classes exclusively. No pre-built component libraries (no shadcn, no MUI, no Ant Design, no Chakra).

---

## 🧱 Component Architecture & Hierarchy

### 1. Home Page (` / `)
- **Navigation Bar (`Navbar`)**
  - Brand Logo
  - Interactive Search Input (`useState` for real-time filtering)
  - User Menu Icons
- **Category Filter (`CategoryBar`)**
  - Horizontal scrollable row with icons and category labels (e.g., Beach, Mansions, Trending).
  - Active state tracking via `useState` to highlight the selected filter.
- **Listing Grid (`ListingGrid` / `ListingCard`)**
  - Responsive card grid displaying photo placeholder, title, price per night, and star rating.
  - Initial loading simulation via `useEffect` and `setTimeout`.

### 2. Catalog / Search Results Page (` /catalog ` or search state view)
- **Catalog Header / Filter Controls**
  - Expanded search parameters and active filter indicators.
- **Results Grid (`CatalogGrid`)**
  - Dynamically filtered listing cards based on user queries and category selections.
- **Empty State Component**
  - Fallback UI when no listings match the search criteria.

### 3. Room Detail Page (` /rooms/[id] `)
- **Image Gallery (`ImageGallery`)**
  - Grid or collage of property photos.
- **Property Header & Details (`PropertyInfo`)**
  - Title, location, host details, and rating summary.
- **Booking Card Widget (`BookingWidget`)**
  - Fixed or sticky bottom/sidebar card showing price per night, date selectors, guest counter, and a "Reserve" action button.
- **Amenities List (`AmenitiesList`)**
  - Grid of available property features (WiFi, kitchen, pool, etc.).