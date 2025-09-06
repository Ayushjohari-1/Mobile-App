import { useSelector, useDispatch } from "react-redux";
import { plus, minus, remove, clearCart } from "../../Redux/Slices/CartSlice";
import { Link } from "react-router-dom";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { motion } from "motion/react";

const Cart = () => {
  // ✅ Get cart state (items + total) from Redux
  const { cartItems, total } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="max-w-6xl mx-auto p-6 flex flex-col">
      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-2xl text-gray-800 font-bold mb-8 flex items-center justify-center gap-3"
      >
        Your Cart 👇
      </motion.h1>

      {/* Clear Cart Button */}
      {cartItems.length > 0 && (
        <div className="flex justify-center mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => dispatch(clearCart())}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-xl shadow-md font-medium text-sm"
          >
            Clear Cart
          </motion.button>
        </div>
      )}

      {/* If cart is empty */}
      {cartItems.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center text-gray-500 text-lg gap-6 h-[60vh]">
          {/* Animated empty cart image */}
          <motion.img
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="Empty Cart"
            className="w-20 h-20 md:w-24 md:h-24 mx-auto"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatDelay: 1.5,
            }}
          />
        </div>
      ) : (
        // If cart has items → show products
        <div className="flex-grow flex flex-col items-center gap-6">
          {cartItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white shadow-lg rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-6 border w-full sm:w-4/5 lg:w-2/3"
            >
              {/* Product Image */}
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-28 h-28 md:w-32 md:h-32 object-cover rounded-xl border"
              />

              {/* Product Details */}
              <div className="flex-1 text-center sm:text-left space-y-2">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  Price:{" "}
                  <span className="text-green-600 font-semibold">
                    ₹{item.price}
                  </span>
                </p>
                <p className="text-gray-600">
                  Quantity:{" "}
                  <span className="font-medium text-gray-800">
                    {item.quantity}
                  </span>
                </p>

                {/* Quantity Controls */}
                <div className="flex justify-center sm:justify-start gap-3 mt-3">
                  <button
                    onClick={() => dispatch(plus(item.id))}
                    className="bg-green-500 hover:bg-green-600 text-white p-2.5 rounded-full shadow-md"
                  >
                    <FaPlus />
                  </button>
                  <button
                    onClick={() => dispatch(minus(item.id))}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white p-2.5 rounded-full shadow-md"
                  >
                    <FaMinus />
                  </button>
                  <button
                    onClick={() => dispatch(remove(item.id))}
                    className="bg-red-500 hover:bg-red-600 text-white p-2.5 rounded-full shadow-md"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Total & Checkout Button */}
      {cartItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-10 bg-white shadow-lg p-6 rounded-2xl border w-full sm:w-4/5 lg:w-2/3 mx-auto text-center"
        >
          <p className="text-2xl md:text-3xl font-bold text-green-600 mb-5">
            Total: ₹{total}
          </p>
          <Link to="/checkout" className="block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md font-semibold w-full"
            >
              Proceed to Checkout
            </motion.button>
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Cart;
