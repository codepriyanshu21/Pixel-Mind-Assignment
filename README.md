
# 🛒 E-Commerce Product Listing App

>A modern, responsive e-commerce product listing page built with Next.js, React Query, Zustand, Tailwind CSS, React Hook Form, and Zod. Product data is fetched from the [Fake Store API](https://fakestoreapi.com/).

## ✨ Features

- **Product Display:**
	- Products shown in a responsive grid (image, name, price, description, rating, category).
	- Data fetched using React Query from Fake Store API.
- **Search & Filter:**
	- Search products by name (client-side filtering).
	- Filter products by category.
	- Search and filter state managed globally with Zustand.
- **Product Details:**
	- Click a product to open a responsive modal with full details.
	- Modal includes image, description, price, rating, and category.
- **Add Product Form (Mock):**
	- Add new products via a form (title, price, description, category, image URL).
	- Form uses React Hook Form and Zod for validation.
	- Submission is simulated (no backend call).
- **Shopping Cart:**
	- Add products to a cart (cart state managed by Zustand).
	- Floating cart icon shows item count and opens the cart modal.
	- Update quantity or remove items in the cart.

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [@tanstack/react-query](https://tanstack.com/query/latest)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [Fake Store API](https://fakestoreapi.com/)

## 🚀 Getting Started

1. **Install dependencies:**
	 ```bash
	 npm install
	 ```

2. **Run the development server:**
	 ```bash
	 npm run dev
	 ```

3. **Open your browser:**
	 Visit [http://localhost:3000](http://localhost:3000)

## 📦 Project Structure

- `src/app/page.tsx` — Main product listing page
- `src/components/` — UI components (ProductCard, ProductModal, SearchFilter, AddProductForm, Cart, FloatingCart)
- `src/services/api.ts` — API functions for fetching products and categories
- `src/stores/useStore.ts` — Zustand store for global state (search, filter, cart)

## 🧪 Features in Detail

- **Product Grid:** Responsive, with loading and empty states.
- **Search & Filter:** Instant client-side filtering after fetch.
- **Product Modal:** Shows all product details, add to cart, and quantity selection.
- **Add Product Form:** Validates input, simulates product addition.
- **Cart:** Add, update, remove items; see total price; floating icon for quick access.

## 📝 Notes

- All product data is from the [Fake Store API](https://fakestoreapi.com/).
- The add product form is a mock and does not persist data.
- Cart state is local to your browser session.

## 📄 License

This project is for educational/demo purposes only.
