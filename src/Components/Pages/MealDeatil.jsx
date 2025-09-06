import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Redux/Slices/CartSlice";
import { motion } from "motion/react";

const MobileDetail = () => {
  const [phone, setPhone] = useState(null); // State for mobile data
  const [loader, setLoader] = useState(true); // Loader state

  const { id } = useParams(); // Get ID from URL
  const navigate = useNavigate(); // Navigation hook

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems); // Access cart items from Redux store

  // Fetch mobile details from API
  useEffect(() => {
    const fetchPhone = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setPhone(res.data);
      } catch (error) {
        console.error(error);
        setPhone(null);
      } finally {
        setLoader(false);
      }
    };
    fetchPhone();
  }, [id]);

  // Handle Add to Cart (check if already added)
  const handleAddToCart = (item) => {
    const isExist = cartItems.find((cartitem) => cartitem.id === item.id);
    if (isExist) {
      alert("Item already added to cart");
    } else {
      dispatch(addToCart({ ...item, quantity: 1 }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="min-h-screen bg-inherit flex items-center justify-center px-4 py-10"
    >
      {/* Loader while fetching data */}
      {loader ? (
        <h1 className="text-center text-xl font-bold text-blue-600">
          Loading Mobile Details...
        </h1>
      ) : phone ? (
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 bg-white shadow-lg p-6 rounded-xl max-w-5xl w-full border-2 border-blue-500">
          {/* Image Section */}
          <div className="w-full md:w-1/2 flex justify-center items-center bg-gray-100 p-6 rounded-xl relative">
            <motion.img
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              src={phone.thumbnail}
              alt={phone.title}
              className="rounded-xl max-h-[400px] w-auto object-contain hover:scale-105"
            />
            {/* Stock Badge */}
            {phone.stock > 0 ? (
              <span className="absolute top-5 left-5 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                In Stock
              </span>
            ) : (
              <span className="absolute top-5 left-5 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                Out of Stock
              </span>
            )}
          </div>

          {/* Details Section */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
            <motion.h1 className="text-3xl font-bold mb-3 text-blue-700">
              {phone.title}
            </motion.h1>
            <motion.p className="text-gray-700 mb-3">
              {phone.description}
            </motion.p>

            {/* Specs */}
            <div className="flex flex-col flex-wrap gap-2 mb-3 justify-center md:justify-start">
              <motion.p className="text-sm text-gray-600">
                <strong>Brand:</strong> {phone.brand}
              </motion.p>
              <motion.p className="text-sm text-gray-600">
                <strong>Category:</strong> {phone.category}
              </motion.p>
              <motion.p className="text-yellow-500 font-semibold">
                ⭐ {phone.rating}
              </motion.p>
              <motion.p className="text-green-700 text-lg font-bold mt-1">
                ₹ {phone.price.toLocaleString()}
              </motion.p>
              <motion.p className="text-gray-600 text-md mt-1">
                Stock: {phone.stock}
              </motion.p>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              {/* Back Button */}
              <motion.button
                onClick={() => navigate(-1)}
                className="bg-gray-200 hover:bg-gray-300 px-6 py-2 rounded text-sm font-semibold"
              >
                ⬅ Back
              </motion.button>

              {/* Add to Cart Button */}
              <motion.button
                onClick={() => handleAddToCart(phone)}
                className={`px-6 py-2 rounded text-sm font-semibold text-white ${
                  phone.stock > 0
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
                disabled={phone.stock === 0}
              >
                Add to Cart
              </motion.button>
            </div>
          </div>
        </div>
      ) : (
        // If no product found
        <motion.h1 className="text-center text-xl font-bold text-red-600">
          Mobile Not Found 😢
        </motion.h1>
      )}
    </motion.div>
  );
};

export default MobileDetail;
