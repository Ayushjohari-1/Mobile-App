import { motion } from "motion/react";
import {
  FaTruck,
  FaMobileAlt,
  FaTools,
  FaHeadset,
  FaCreditCard,
  FaGlobe,
  FaShoppingCart,
  FaClipboardCheck,
  FaBoxOpen,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// ✅ Service cards data
const services = [
  {
    icon: <FaTruck />,
    title: "Fast Delivery",
    desc: "Get your mobiles delivered quickly & safely.",
    color: "from-cyan-50 to-blue-50 border-blue-200",
  },
  {
    icon: <FaMobileAlt />,
    title: "Latest Smartphones",
    desc: "We offer the newest mobiles at unbeatable prices.",
    color: "from-purple-50 to-pink-50 border-purple-200",
  },
  {
    icon: <FaTools />,
    title: "Repair & Care",
    desc: "Reliable mobile repair & maintenance services.",
    color: "from-yellow-50 to-orange-50 border-orange-200",
  },
  {
    icon: <FaCreditCard />,
    title: "Easy EMI Options",
    desc: "Buy your mobile with flexible EMI plans.",
    color: "from-green-50 to-lime-50 border-green-200",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Always here to help you with your mobile queries.",
    color: "from-pink-50 to-red-50 border-pink-200",
  },
  {
    icon: <FaGlobe />,
    title: "PAN India Shipping",
    desc: "We deliver mobiles across all major cities in India.",
    color: "from-indigo-50 to-purple-50 border-indigo-200",
  },
];

const Service = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* 🌟 Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white py-16 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl font-bold "
        >
          Our Services
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-3 text-md opacity-90"
        >
          Explore our top-class mobile solutions designed for your convenience.
        </motion.p>
      </section>

      {/* 📦 Services Cards */}
      <div className="max-w-6xl mx-auto px-8 py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`bg-gradient-to-br p-6 rounded-xl shadow-md hover:shadow-2xl cursor-pointer border-2 text-center ${s.color}`}
          >
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl text-blue-600 mb-4 flex justify-center"
            >
              {s.icon}
            </motion.div>
            {/* Title */}
            <motion.h3
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg font-semibold"
            >
              {s.title}
            </motion.h3>
            {/* Description */}
            <motion.p
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-gray-700 mt-2"
            >
              {s.desc}
            </motion.p>
          </motion.div>
        ))}
      </div>

      {/* 🛒 Process Section */}
      <section className="text-black py-16">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto px-8 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl font-bold mb-10 text-black"
          >
            How It Works
          </motion.h2>
          {/* Steps grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaShoppingCart />,
                title: "Choose Mobile",
                desc: "Browse and pick your favorite smartphone.",
                color: "from-cyan-50 to-blue-50 border-blue-200",
              },
              {
                icon: <FaClipboardCheck />,
                title: "Place Order",
                desc: "Complete your order securely and quickly.",
                color: "from-purple-50 to-pink-50 border-purple-200",
              },
              {
                icon: <FaBoxOpen />,
                title: "Get Delivery",
                desc: "Receive your mobile right at your doorstep.",
                color: "from-yellow-50 to-orange-50 border-orange-200",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className={`p-6 rounded-xl shadow-md hover:shadow-2xl cursor-pointer border-2 text-center bg-gradient-to-br ${step.color}`}
              >
                {/* Step Icon */}
                <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-4xl text-purple-500 mb-3 flex justify-center"
                >
                  {step.icon}
                </motion.div>
                {/* Step Title */}
                <motion.h3
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-xl font-semibold"
                >
                  {step.title}
                </motion.h3>
                {/* Step Description */}
                <motion.p
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="text-gray-700 mt-2"
                >
                  {step.desc}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 📞 Call To Action Section */}
      <section className="text-black py-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl md:text-3xl font-semibold mb-4"
          >
            Need Any Help?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-6"
          >
            Contact us today and we’ll assist you with your mobile needs.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 text-white px-8 py-2 rounded-lg font-bold hover:brightness-110"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default Service;
