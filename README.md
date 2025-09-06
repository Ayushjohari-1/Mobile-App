# Mobile App (React + Redux)

A fully functional **Mobile App Website** built using **React.js, Redux Toolkit, Tailwind CSS, Axios, React Router DOM, and localStorage**.  
The app provides features like product browsing, cart management, search, filtering, pagination, and responsive UI.

---

## ✨ Features

- 🏠 **Home Page** – Displays food items dynamically from API.
- 📖 **About Page** – Information about the website.
- 🔍 **Search & Filters** – Search Mobile by name, filter by category/area/ingredients.
- 📄 **Pagination** – Loads Mobile page by page (9 per page).
- 🍽️ **Product Details Page** – View full details of any Mobile.
- 🛒 **Cart Functionality** (Redux Toolkit + localStorage):
  - Add to Cart
  - Remove from Cart
  - Increase / Decrease Quantity
  - Clear All
  - Persistent cart data after refresh
- 📱 **Responsive Navbar** – Toggle menu + active link highlighting.
- ⚡ **Performance Optimized** with `useMemo` and `useEffect`.

---

## 🛠️ Tech Stack

- **React.js (Vite)**
- **Tailwind CSS**
- **React Router DOM**
- **Redux Toolkit**
- **Axios**
- **localStorage**
- **Framer Motion** (for animations)

---

## 📂 Project Folder Structure

food-website/
│── public/
│── src/
│ ├── All-Img/ # All project images
│ ├── assets/ # Additional assets
│ ├── Components/ # Reusable components
│ │ ├── AppLayout/ # Layout wrapper
│ │ │ └── AppLayout.jsx
│ │ ├── Header/ # Navbar + Footer
│ │ │ ├── Navbar.jsx
│ │ │ └── Footer.jsx
│ │
│ ├── Pages/ # Main project pages
│ │ ├── About.jsx
│ │ ├── Cart.jsx
│ │ ├── Checkout.jsx
│ │ ├── Contact.jsx
│ │ ├── Home.jsx
│ │ ├── MealDeatil.jsx
│ │ ├── Scrollontop.jsx
│ │ └── Service.jsx
│ │
│ ├── Redux/ # Redux Toolkit setup
│ │ ├── Slices/
│ │ │ ├── CartSlice.js
│ │ └── Store.js
│ │
│ ├── App.css
│ ├── App.jsx
│ ├── index.css
│ ├── main.jsx
│
├── .gitignore
├── package.json
├── package-lock.json
├── README.md

## ⚡ Tech Stack

- React.js (Frontend Framework)
- Redux Toolkit (State Management)
- React Router DOM (Routing)
- Tailwind CSS (Styling)
- Framer Motion (Animations)
- Axios (API Calls)
- LocalStorage (Data Persistence)

## 🚀 Features

- 🏠 Multi-page website (Home, About, Services, Contact, Cart, Checkout, Meal Detail)
- 🛒 Full Cart functionality (Add, Remove, Quantity Update, Clear Cart)
- 💾 Cart data stored in LocalStorage (persists after refresh)
- 📱 Fully responsive UI with Tailwind CSS
- 🎨 Smooth animations using Framer Motion
- 🔍 Product detail view (Mobile Detail page)
- 📧 Contact form with EmailJS integration
- 📦 Organized folder structure for scalability

## 🔧 Installation & Setup

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/food-website.git
   ```

cd food-website
npm install
npm run dev

---

### 7. Usage

```markdown
## 🖥️ Usage

- Open `http://localhost:5173/` in your browser.
- Browse products from the **Home Page**.
- Click on any item to view details in **MealDetail Page**.
- Add products to the **Cart** and manage them (increase/decrease quantity, remove, clear cart).
- Proceed to **Checkout Page**.
- Navigate between pages using the responsive Navbar.
```

## 🔮 Future Improvements

- 🔐 Authentication (Login / Signup)
- 💳 Payment Gateway Integration
- ❤️ Wishlist / Favorite Products
- 🌍 Multi-language support
