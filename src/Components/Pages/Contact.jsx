import { motion } from "motion/react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef(); // Reference to the contact form
  const [status, setStatus] = useState(""); // For showing success/error messages

  // EmailJS credentials (replace with your own from EmailJS dashboard)
  const ServiceId = "service_nmgspij";
  const TemplateId = "template_pnrbird";
  const PublicKey = "-4qRbnSiI_2EJyfgG";

  // Function to send email using EmailJS
  const sendEmail = (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    emailjs
      .sendForm(ServiceId, TemplateId, form.current, {
        publicKey: PublicKey,
      })
      .then(
        () => {
          // ✅ Success case
          setStatus("✅ Your message has been sent successfully!");
          e.target.reset(); // Reset form after submission
        },
        (error) => {
          // ❌ Error case
          console.error("FAILED...", error.text);
          setStatus("❌ Failed to send message. Please try again later.");
        }
      );
  };

  return (
    <section className="py-20" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16 text-black"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-extrabold mb-3">Contact Us</h2>
          <p className="text-lg text-gray-800">
            Have questions about our mobiles or need assistance? Reach out to
            us!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ rotateY: 5, rotateX: 3, scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="relative p-10 rounded-3xl bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 shadow-2xl overflow-hidden"
          >
            <h3 className="text-2xl font-bold mb-4 text-white relative z-10">
              Get in Touch
            </h3>
            <p className="text-white relative z-10">
              Questions about our mobile collection, support, or offers — we're
              here to help! 📩
            </p>

            {/* Contact Info Items */}
            <div className="space-y-4 mt-6 relative z-10">
              {/* Phone */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 text-white shadow-lg hover:brightness-110 transition">
                <FaPhoneAlt className="text-2xl" />
                <span className="font-medium">+91 8218190399</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-purple-400 via-pink-400 to-rose-500 text-white shadow-lg hover:brightness-110 transition">
                <FaEnvelope className="text-2xl" />
                <span className="font-medium">ayushjohari49@gmail.com</span>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white shadow-lg hover:brightness-110 transition">
                <FaMapMarkerAlt className="text-2xl" />
                <span className="font-medium">Mainpuri, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6 relative z-10">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/30 text-white p-3 rounded-full hover:bg-white/50 transition shadow-lg"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/30 text-white p-3 rounded-full hover:bg-white/50 transition shadow-lg"
              >
                <FaGithub />
              </a>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ rotateY: -5, rotateX: -3, scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="relative p-10 rounded-3xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 shadow-2xl overflow-hidden"
          >
            <h3 className="text-2xl font-bold mb-6 text-white relative z-10">
              Send Us a Message
            </h3>
            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5 relative z-10"
            >
              {/* Input for Name */}
              <input
                type="text"
                placeholder="Your Name"
                name="user_name"
                required
                className="w-full p-4 rounded-xl border border-white/30 bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white/50 transition"
              />

              {/* Input for Email */}
              <input
                type="email"
                placeholder="Your Email"
                name="user_email"
                required
                className="w-full p-4 rounded-xl border border-white/30 bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white/50 transition"
              />

              {/* Textarea for Message */}
              <textarea
                rows="5"
                placeholder="Your Message"
                name="message"
                required
                className="w-full p-4 rounded-xl border border-white/30 bg-white/20 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white/50 transition"
              ></textarea>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold text-white bg-white/30 hover:bg-white/50 transition shadow-lg"
              >
                Send Message
              </button>
            </form>

            {/* Show success or error message */}
            {status && (
              <p className="text-center mt-4 text-white font-medium">
                {status}
              </p>
            )}
          </motion.div>
        </div>

        {/* Google Map */}
        <motion.div
          className="mt-16 rounded-3xl overflow-hidden shadow-2xl border border-white/30 hover:scale-105 transition-transform bg-gradient-to-tr from-orange-400 via-yellow-300 to-red-400"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.9427485574877!2d80.94616531504387!3d26.84669398315448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be2d64ecfddbf%3A0x74a4f8f7c2b0b8d!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1702900000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            allowFullScreen=""
            loading="lazy"
            className="rounded-3xl"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
