# React Product List Page 🛒

A fully functional product listing and cart application built with **React 19** and **Vite**. This project focuses on component-based architecture, React state management with hooks, CSS Modules for scoped styling, and responsive image handling with the `<picture>` element.

## 🚀 Overview

The goal was to build a dessert product listing page where users can browse items, add them to a cart, and confirm their order. The application features dynamic cart management with quantity controls, an order confirmation modal, and responsive product images that adapt to different screen sizes.

## 🔗 Links

- **Live Site:** [View Live Demo](https://altindaselif.github.io/11-react-product-list-page/)
- **Code:** [View GitHub Repository](https://github.com/altindaselif/11-react-product-list-page)

## 💡 Key Features

- **🛒 Dynamic Cart Management:** Add products to cart, increment or decrement quantities (capped at 10), and remove individual items.
- **🖼️ Responsive Images:** Uses the native `<picture>` element with `<source>` breakpoints to serve mobile, tablet, or desktop images depending on screen size.
- **✅ Order Confirmation Modal:** Displays a summary of all cart items with quantities and prices, plus an order total, when the user confirms their order.
- **🔄 New Order Flow:** Confirming an order and starting a new one resets the cart and closes the modal cleanly.
- **♿ Accessibility:** Semantic HTML, `aria-label` attributes on all interactive controls, and `type="button"` on every non-submit button.

## 📸 Screenshots

- [View Desktop Version](./desktop-screenshot.png)
- [View Tablet Version](./tablet-screenshot.png)
- [View Mobile Version](./mobile-screenshot.png)

## 🛠️ Technical Implementation

### 1. Component Architecture

The UI is split into focused, single-responsibility components: `ProductList`, `ProductCard`, `CartActionButton`, `Cart`, `CartItem`, `OrderConfirmationModal`, and `ConfirmedCartItem`. All cart state lives in `App` and is passed down as props, keeping child components presentational where possible.

### 2. Cart State Management

Cart logic is handled entirely in `App` with four handler functions: `handleAddToCart`, `handleIncrement`, `handleDecrement`, and `handleRemoveItem`. Decrementing an item to zero automatically removes it from the cart via a chained `.filter()`. A duplicate guard in `handleAddToCart` prevents the same product from being added twice.

### 3. Quantity Controls

The `CartActionButton` component toggles between an "Add to Cart" button and an increment/decrement control depending on whether the product is already in the cart. The increment button is disabled when the quantity reaches 10, enforced both in the UI and in the `handleIncrement` handler via `Math.min`.

### 4. Responsive Images with `<picture>`

Each `ProductCard` uses a native `<picture>` element with `<source>` tags and `media` attributes to serve the appropriately sized image for the current viewport, falling back to the desktop image by default.

### 5. Order Confirmation Modal

The `OrderConfirmationModal` renders conditionally based on `isModalOpen` state. It receives the current cart and calculates the order total independently, displaying each item via `ConfirmedCartItem` with its thumbnail, quantity, unit price, and line total.

### 6. CSS Modules for Scoped Styles

Each component has a co-located `.module.css` file. Dynamic class combinations are composed with template literals, such as applying an active border style to product images when they are added to the cart.

## 🧰 Built With

- **React 19**
- **Vite**
- **CSS Modules**
- **ESLint** (with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`)
- **gh-pages** (for deployment)

## ✍️ Author

- **LinkedIn:** [Elif Altındaş](https://www.linkedin.com/in/elifaltindas/)
- **Frontend Mentor:** [@altindaselif](https://www.frontendmentor.io/profile/altindaselif)
- **GitHub:** [@altindaselif](https://github.com/altindaselif)
