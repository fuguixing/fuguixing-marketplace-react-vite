# Marketplace Frontend – React Assessment (Enhanced)

This project is a React frontend for the Marketplace Backend API used in the
assessment. It focuses on clean, maintainable components and covers all
**Must-Have** features plus several **Nice-to-Have** enhancements.

## Tech Stack

- React 18
- Vite
- React Router v6
- Axios
- Context API (Auth + Cart)

## Implemented Features

### Core (Assessment Must-Have)

1. **Authentication**
   - Login form using `POST /api/auth/login`
   - JWT token stored in `localStorage`
   - Axios interceptor attaches `Authorization: Bearer <token>`
   - Protected routes for products, product detail, cart, profile, and orders
   - Logout button in the navbar

2. **Products**
   - Products page listing items from `GET /api/products`
   - Shows name, price, slug, and image
   - Product detail page using `GET /api/products/:id`

3. **Shopping Cart**
   - Add items to cart from product list and detail page
   - Display cart items in a dedicated Cart page
   - Update quantities and remove items
   - Display total price and cart item count in the navbar

### Nice-to-Have Enhancements

- **Product filtering/search**
  - Search bar on the Products page
  - Filters by product name, description, and tags (case-insensitive)

- **User profile page**
  - `/profile` route
  - Displays basic user info (name, email, role)
  - User data populated from login response and/or `/api/auth/profile`

- **Order history**
  - `/orders` route
  - Integrates with `GET /api/orders`
  - Shows order ID, status, item count, total, and created date
  - Gracefully handles missing or differently shaped data

- **Better error handling**
  - Reusable `<ErrorMessage />` component
  - Global `<ErrorBoundary />` wrapping the app
  - Clear error messages for auth, products, detail, and orders

- **Responsive design**
  - Responsive navbar
  - Responsive product grid
  - Product detail layout collapses to a single column on small screens
  - Horizontal scroll for tables on small devices

## Project Structure

```text
src/
  components/
    Cart.jsx
    ErrorBoundary.jsx
    ErrorMessage.jsx
    Loader.jsx
    Navbar.jsx
    ProductCard.jsx
    SearchBar.jsx
  context/
    AuthContext.jsx
    CartContext.jsx
  pages/
    Login.jsx
    Orders.jsx
    ProductDetail.jsx
    Products.jsx
    Profile.jsx
  services/
    api.js
  App.jsx
  main.jsx
  index.css
```

## Running the Project

1. Start the backend server (Marketplace API) on `http://localhost:3000`
   as described in the backend README.

2. In this frontend directory:

   ```bash
   npm install
   npm run dev
   ```

3. Open the app in the browser (default Vite dev server: `http://localhost:5173`).

4. Login using the test credentials:

   ```text
   Email: john.doe@example.com
   Password: password123
   ```

## Notes

- Cart is implemented with local React state via `CartContext` for clarity.
- Error states, loading states, and empty states are all handled gracefully.
- The code is intentionally structured with separation of concerns:
  services, contexts, components, and pages.
