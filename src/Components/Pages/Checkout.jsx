import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../../Redux/Slices/CartSlice";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaCreditCard, FaShoppingBag } from "react-icons/fa";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);

  // ✅ Calculate total amount of all items
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ✅ Form state management
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  // ✅ Payment handler function
  const handlePayment = (e) => {
    e.preventDefault();

    // Validation: check if name is entered
    if (!name.trim()) {
      alert("Please enter your full name");
      return;
    }

    // Validation: card number should be exactly 8 digits
    if (cardNumber.length !== 8) {
      alert("Card number must be exactly 8 digits");
      return;
    }

    // Validation: only numbers allowed
    if (!/^[0-9]+$/.test(cardNumber)) {
      alert("Card number should contain digits only");
      return;
    }

    // Simulate payment processing
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentDone(true);
      dispatch(clearCart()); // clear cart after successful payment
    }, 2000);
  };

  // ✅ Restrict card input to numbers only (max 8 digits)
  const handleCardChange = (e) => {
    const val = e.target.value;
    if (/^[0-9]*$/.test(val)) {
      if (val.length <= 8) setCardNumber(val);
    } else {
      alert("Only numbers are allowed in card number");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-lg border border-gray-200"
      >
        {/* Checkout Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl font-extrabold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          <FaShoppingBag className="inline-block mr-2" /> Secure Checkout
        </motion.h2>

        {/* ✅ Order Summary Section */}
        <div className="mb-8 text-center">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-semibold text-lg mb-4 text-gray-700"
          >
            🛍️ Order Summary
          </motion.h3>

          {cartItems.length > 0 ? (
            <>
              {/* List of all cart items */}
              <ul className="mb-4 space-y-3 text-left">
                {cartItems.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 * idx }}
                    className="flex justify-between bg-gray-50 px-4 py-2 rounded-xl shadow-sm hover:shadow-md"
                  >
                    <span className="font-medium text-gray-800">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="text-blue-600 font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* Total amount */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="font-bold text-xl text-center text-green-600"
              >
                Total: ₹{totalAmount.toFixed(2)}
              </motion.div>
            </>
          ) : (
            <p className="text-gray-500">Your cart is empty.</p>
          )}
        </div>

        {/* ✅ Payment Form (if not done) */}
        {!paymentDone ? (
          <form onSubmit={handlePayment} className="space-y-5">
            {/* Full Name Input */}
            <motion.div className="relative">
              <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <motion.input
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-xl p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </motion.div>

            {/* Card Number Input */}
            <motion.div className="relative">
              <FaCreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <motion.input
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                type="text"
                placeholder="Enter 8-digit card number"
                value={cardNumber}
                className="w-full border rounded-xl p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
                onChange={handleCardChange}
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              type="submit"
              disabled={isProcessing || cartItems.length === 0}
              className={`w-full py-3 rounded-xl text-white font-semibold shadow-lg  ${
                isProcessing || cartItems.length === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105"
              }`}
            >
              {isProcessing ? "Processing Payment..." : "Pay Securely"}
            </motion.button>
          </form>
        ) : (
          // ✅ Success Message (after payment)
          <div className="flex flex-col justify-center items-center text-center min-h-[200px] space-y-4">
            <motion.h3
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500"
            >
              ✅ Payment Successful!
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-gray-600"
            >
              Thank you for your purchase 🎉
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, scale: [0.8, 1.1, 1] }}
              transition={{ duration: 0.8, delay: 1 }}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg hover:scale-105"
              onClick={() => navigate("/")}
            >
              Go to Home
            </motion.button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
