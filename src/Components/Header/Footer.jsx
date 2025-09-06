// Import social media icons from react-icons library
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    // Footer container with background color, text style, and padding
    <footer className="bg-blue-500 text-white font-semibold text-sm py-6 mt-auto">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-12 lg:px-24">
        {/* Left Section - Brand / Logo */}
        <div className="text-2xl font-extrabold text-center md:text-left">
          MyStore
        </div>

        {/* Middle Section - Copyright Text */}
        <div className="text-center font-semibold text-lg">
          © {new Date().getFullYear()} | Made with ❤️ by Ayush Johari
        </div>

        {/* Right Section - Social Media Icons */}
        <div className="flex gap-4 text-2xl md:text-3xl justify-center md:justify-end">
          {/* GitHub Profile Link */}
          <a
            href="https://github.com/Ayushjohari-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="hover:text-black transition-colors duration-300" />
          </a>

          {/* LinkedIn Profile Link */}
          <a
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="hover:text-black transition-colors duration-300" />
          </a>
        </div>
      </div>
    </footer>
  );
};

// Export Footer component to use in other files
export default Footer;
