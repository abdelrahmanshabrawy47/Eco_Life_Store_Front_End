# Eco Life Store

Eco Life Store is a React and Vite frontend for browsing sustainable products, managing a shopping cart and addresses, checkout, and order history.

## Technologies

- React
- Vite
- React Router
- Plain CSS
- Laravel API

## Installation

```bash
npm install
```

Create the local environment file if it does not exist:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

## Development

Start the frontend:

```bash
npm run dev
```

Run validation:

```bash
npm run build
npm run lint
```

## API configuration

Set `VITE_API_URL` in `.env.local`:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

The frontend sends JSON requests to the Laravel API. Protected requests use `eco_token` from local storage as a bearer token.

## Backend startup

Start the Laravel backend from its repository with its configured database and development server. The frontend expects the API at `http://127.0.0.1:8000/api` and allows the Vite origin `http://localhost:5173`.

The database starts empty and has no seeders. Create categories and products through the backend Blade admin.

## Demo flow

1. Start the Laravel API.
2. Start the Vite frontend.
3. Open the backend Blade admin at `/admin/login`.
4. Create 2–3 categories.
5. Create 6–8 products.
6. Register a new user.
7. Browse products.
8. Search products.
9. Filter by category.
10. Open a product.
11. Add the product to the cart.
12. Change quantity.
13. Add an address.
14. Checkout using cash on delivery.
15. View the order.
16. Log out.
17. Log in again.
18. Confirm the order still appears.
