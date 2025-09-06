import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaBars, FaTimes } from "react-icons/fa";
import { ImCart } from "react-icons/im";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  // Get cart items from Redux store
  const { cartItems } = useSelector((state) => state.cart || { cartItems: [] });

  // State for mobile menu toggle
  const [menuOpen, setMenuOpen] = useState(false);

  // State for navbar background on scroll
  const [isScrolled, setIsScrolled] = useState(false);

  // Cart items count
  const cartCount = cartItems.length;

  // Handle navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active link styling
  const navLinkClass = ({ isActive }) =>
    isActive ? "text-blue-600 font-bold" : "text-gray-700 hover:text-blue-500";

  // Framer motion: parent container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Framer motion: individual item animation
  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold text-blue-700">
          MyStore
        </Link>

        {/* Desktop Menu with animation */}
        <motion.div
          className="hidden md:flex gap-6 text-lg font-medium items-center"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {[
            { path: "/", label: "Home" },
            { path: "/about", label: "About" },
            { path: "/service", label: "Service" },
            { path: "/contact", label: "Contact" },
          ].map((link) => (
            <motion.div key={link.path} variants={itemVariants}>
              <NavLink to={link.path} className={navLinkClass}>
                {link.label}
              </NavLink>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Section */}
        <div className="flex items-center gap-5">
          {/* Cart Icon */}
          <NavLink to="/cart" className="relative">
            <ImCart size={22} className="text-gray-700 hover:text-blue-500" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </NavLink>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center ">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu with animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute top-full left-0 w-full md:hidden bg-white shadow-md px-6 py-4 rounded-b-2xl z-40"
          >
            <motion.ul
              className="space-y-4 text-lg font-medium"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/service", label: "Service" },
                { path: "/contact", label: "Contact" },
              ].map((link) => (
                <motion.li key={link.path} variants={itemVariants}>
                  <NavLink
                    to={link.path}
                    className={navLinkClass}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
