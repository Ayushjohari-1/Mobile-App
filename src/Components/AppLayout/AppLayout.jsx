// Import components used in the layout
import Navbar from "../../Components/Header/Navbar";
import Footer from "../../Components/Header/Footer";
import { Outlet } from "react-router-dom";
import Scrollontop from "../Pages/Scrollontop";

const AppLayout = () => {
  return (
    // Parent container with flexbox and full height
    <div className="flex flex-col min-h-screen">
      {/* Top navigation bar */}
      <Navbar />

      {/* Main content area where pages will be rendered */}
      <main className="flex-grow pt-14">
        {/* Outlet is used to render child routes */}
        <Outlet />
      </main>

      {/* Footer section */}
      <Footer />

      {/* Scroll-to-top button (appears when user scrolls down) */}
      <Scrollontop />
    </div>
  );
};

// Export AppLayout component to use as the main layout wrapper
export default AppLayout;
