import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "./Redux/Store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Tailwind
import "./index.css";

// Components

import Home from "./Components/Pages/Home";
import About from "./Components/Pages/About";
import Service from "./Components/Pages/Service";
import Contact from "./Components/Pages/Contact";
import Cart from "./Components/Pages/Cart";
import Checkout from "./Components/Pages/Checkout";
import MealDetail from "./Components/Pages/MealDeatil";
import AppLayout from "./Components/AppLayout/AppLayout";

// Router
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "service", element: <Service /> },
      { path: "contact", element: <Contact /> },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout /> },
      { path: "phone/:id", element: <MealDetail /> },
    ],
  },
  { path: "*", element: <Home /> }, // agar koi galat route hai to home pe bhej dega
]);

// Main App
const Main = () => {
  return <RouterProvider router={router} />;
};

// Render
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Main />
  </Provider>
);
