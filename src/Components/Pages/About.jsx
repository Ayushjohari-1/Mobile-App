// 👉 Import team images (from assets or All-Img folder)
import team1 from "../../All-Img/About-1.jpg";
import team2 from "../../All-Img/About-2.jpg";
import team3 from "../../All-Img/About-3.jpg";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

// 👉 Import React Icons
import {
  FaMoneyBillWave,
  FaLaptopCode,
  FaShippingFast,
  FaHeadset,
} from "react-icons/fa";

// 📄 About Page Component
const About = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* 🔹 Hero / Banner Section */}
      <section className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white py-16 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl font-bold"
        >
          About Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-3 text-md opacity-90"
        >
          We are passionate about delivering the latest and best mobile phones
          to our customers with unbeatable offers.
        </motion.p>
      </section>

      {/* 🔹 Mission & Vision Section */}
      <div className="max-w-6xl mx-auto px-8 py-16 grid md:grid-cols-2 gap-8">
        {/* Mission Card */}
        <motion.div className="p-8 rounded-xl shadow-md hover:shadow-2xl cursor-pointer  border-2 border-blue-300 bg-gradient-to-br from-blue-50 to-cyan-50">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl font-semibold mb-2"
          >
            🎯 Our Mission
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-gray-700"
          >
            To offer high-quality mobile devices at the best prices, ensuring
            every customer enjoys a seamless shopping experience.
          </motion.p>
        </motion.div>

        {/* Vision Card */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          className="border-2 border-blue-300 p-8 rounded-xl shadow-md hover:shadow-2xl cursor-pointer  bg-gradient-to-br from-purple-50 to-pink-50"
        >
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl font-semibold mb-2"
          >
            🚀 Our Vision
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-gray-700"
          >
            To be the most trusted online mobile store, recognized for our
            quality products and excellent customer support.
          </motion.p>
        </motion.div>
      </div>

      {/* 🔹 Team Section */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Section Title */}
        <div className="text-center mb-10 text-black">
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl font-bold"
          >
            Meet Our Team
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-gray-600"
          >
            The people who make our mobile store possible
          </motion.p>
        </div>

        {/* 👇 Team Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Founder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false }}
            className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl shadow-md text-center hover:shadow-2xl cursor-pointer border-2 border-blue-200"
          >
            <motion.img
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              src={team1}
              alt="Founder"
              className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
            />
            <motion.h3
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-lg font-semibold"
            >
              Same Curran
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="text-gray-700"
            >
              Founder & CEO
            </motion.p>
          </motion.div>

          {/* Developer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false }}
            className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-xl shadow-md text-center hover:shadow-2xl cursor-pointer  border-2 border-purple-200"
          >
            <motion.img
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              src={team2}
              alt="Developer"
              className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
            />
            <motion.h3
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-lg font-semibold"
            >
              Neha Sharma
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="text-gray-700"
            >
              Lead Developer
            </motion.p>
          </motion.div>

          {/* Designer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: false }}
            className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl shadow-md text-center hover:shadow-2xl cursor-pointer border-2 border-orange-200"
          >
            <motion.img
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              src={team3}
              alt="Designer"
              className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
            />
            <motion.h3
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-lg font-semibold"
            >
              Joe Deo
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="text-gray-700"
            >
              UI/UX Designer
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* 🔹 Why Choose Us Section */}
      <section className="text-black py-16">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          className="max-w-6xl mx-auto px-8 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl font-bold mb-10 text-black"
          >
            Why Choose Us?
          </motion.h2>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Affordable Prices */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 hover:shadow-2xl cursor-pointer  p-6 rounded-lg flex flex-col items-center border-2 border-blue-200">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <FaMoneyBillWave className="text-green-500 text-3xl mb-2" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="font-bold"
              >
                Affordable Prices
              </motion.h3>
            </div>

            {/* Latest Mobile Tech */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-2xl cursor-pointer  p-6 rounded-lg flex flex-col items-center border-2 border-purple-200">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <FaLaptopCode className="text-blue-500 text-3xl mb-2" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="font-bold"
              >
                Latest Mobile Tech
              </motion.h3>
            </div>

            {/* Fast Delivery */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 hover:shadow-2xl cursor-pointer  p-6 rounded-lg flex flex-col items-center border-2 border-orange-200">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <FaShippingFast className="text-orange-500 text-3xl mb-2" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="font-bold"
              >
                Fast Delivery
              </motion.h3>
            </div>

            {/* Customer Support */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 hover:shadow-2xl cursor-pointer  p-6 rounded-lg flex flex-col items-center border-2 border-purple-200">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <FaHeadset className="text-purple-500 text-3xl mb-2" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="font-bold"
              >
                Customer Support
              </motion.h3>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 🔹 Call To Action */}
      <section className="text-black py-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
        >
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl md:text-3xl font-semibold mb-4"
          >
            Want to know more?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-6"
          >
            Contact us today and explore our latest mobile collection.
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

export default About;
