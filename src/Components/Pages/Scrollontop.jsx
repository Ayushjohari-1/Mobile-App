import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const Scrollontop = () => {
  const [showButton, setShowButton] = useState(false); // State to control button visibility

  useEffect(() => {
    // Show button only when user scrolls down 300px
    const handleScroll = () => setShowButton(window.scrollY > 300);

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Cleanup event listener on component unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {showButton && (
        <button
          onClick={scrollToTop}
          className="hidden sm:flex fixed bottom-24 right-5 p-3 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 cursor-pointer"
        >
          {/* Up Arrow Icon */}
          <FaArrowUp size={13} />
        </button>
      )}
    </>
  );
};

export default Scrollontop;
