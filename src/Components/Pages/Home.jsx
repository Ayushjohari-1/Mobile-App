import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../Redux/Slices/CartSlice";
import { motion } from "motion/react";
import About from "./About";
import Service from "./Service";
import Contact from "./Contact";

const Home = () => {
  // State for mobiles, filters, sorting, and pagination
  const [mobile, setMobile] = useState([]);
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("All");
  const [priceSort, setPriceSort] = useState("");
  const [ratingSort, setRatingSort] = useState("");
  const [loader, setLoader] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Fetch mobiles from API
  useEffect(() => {
    (async () => {
      setLoader(true);
      try {
        const res = await axios.get(
          "https://dummyjson.com/products/category/smartphones"
        );
        setMobile(res.data.products);
      } catch (error) {
        console.error("Error fetching mobiles:", error);
      } finally {
        setLoader(false);
      }
    })();
  }, []);

  // Filtering and sorting mobiles
  const filteredMobile = useMemo(() => {
    let result = [...mobile];
    if (search)
      result = result.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    if (brandFilter !== "All")
      result = result.filter((item) => item.brand === brandFilter);
    if (priceSort === "high") result.sort((a, b) => b.price - a.price);
    if (priceSort === "low") result.sort((a, b) => a.price - b.price);
    if (ratingSort === "high") result.sort((a, b) => b.rating - a.rating);
    if (ratingSort === "low") result.sort((a, b) => a.rating - b.rating);
    return result;
  }, [search, brandFilter, priceSort, ratingSort, mobile]);

  // Pagination logic
  const totalPages = Math.ceil(filteredMobile.length / itemsPerPage);
  const currentItems = useMemo(
    () => filteredMobile.slice((page - 1) * itemsPerPage, page * itemsPerPage),
    [filteredMobile, page]
  );

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setBrandFilter("All");
    setPriceSort("");
    setRatingSort("");
    setPage(1);
  };

  return (
    <>
      <div className="lg:px-30 xl:px-32 2xl:px-40">
        {/* Search bar and filter section */}
        <div
          className="flex flex-col justify-center items-center mt-10 gap-4 px-6 mb-5 
                     xl:flex-row xl:items-center lg:flex-row"
        >
          {/* Search Input */}
          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <input
              type="text"
              placeholder="Search Mobile..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-6 py-3 border-2 border-blue-300 rounded-full 
                         focus:outline-none focus:ring-2 focus:ring-blue-400 
                         placeholder:text-gray-500 font-semibold shadow-sm 
                         text-base md:text-lg"
            />
          </motion.div>

          {/* Filters */}
          <motion.div
            className="flex flex-col w-full gap-3 bg-white p-4 rounded-2xl shadow-lg 
                       sm:flex-row sm:justify-between
                       lg:flex-row 
                       xl:flex-row xl:gap-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {/* Brand Filter */}
            <select
              value={brandFilter}
              onChange={(e) => {
                setBrandFilter(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2 rounded-full border border-blue-300 bg-white text-gray-700 flex-1"
            >
              <option value="All">All Brands</option>
              <option value="Apple">Apple</option>
              <option value="Samsung">Samsung</option>
              <option value="Oppo">Oppo</option>
              <option value="Huawei">Huawei</option>
              <option value="Xiaomi">Xiaomi</option>
            </select>

            {/* Price Sort */}
            <select
              value={priceSort}
              onChange={(e) => {
                setPriceSort(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2 rounded-full border border-blue-300 bg-white text-gray-700 flex-1"
            >
              <option value="">Sort by Price</option>
              <option value="high">High → Low</option>
              <option value="low">Low → High</option>
            </select>

            {/* Rating Sort */}
            <select
              value={ratingSort}
              onChange={(e) => {
                setRatingSort(e.target.value);
                setPage(1);
              }}
              className="px-4 py-2 rounded-full border border-blue-300 bg-white text-gray-700 flex-1"
            >
              <option value="">Sort by Rating</option>
              <option value="high">High → Low</option>
              <option value="low">Low → High</option>
            </select>

            {/* Reset Button */}
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-full border border-blue-300 bg-white text-gray-700 flex-1 hover:bg-red-500 duration-75 hover:text-white"
            >
              Reset
            </button>
          </motion.div>
        </div>

        {/* Product Cards */}
        <div className="px-5 mb-3">
          {loader ? (
            // Loader state
            <h1 className="text-2xl font-semibold text-center text-blue-600">
              Loading Mobiles...
            </h1>
          ) : currentItems.length === 0 ? (
            // No items found
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-2xl font-semibold text-center text-red-500"
            >
              No mobiles found.
            </motion.h1>
          ) : (
            <>
              {/* Header */}
              <div className="mb-10 flex flex-col items-center text-black gap-3 text-center">
                <motion.h1
                  initial={{ opacity: 0, y: -50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-3xl font-bold"
                >
                  Mobile Collection .....
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: -50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-lg opacity-90"
                >
                  Discover top-class smartphones at unbeatable prices.
                </motion.p>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 px-3">
                {currentItems.map((phone) => (
                  <div
                    key={phone.id}
                    onClick={() => navigate(`/phone/${phone.id}`)}
                    className="relative bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer border-2 border-blue-300"
                  >
                    {/* Product Image */}
                    <motion.img
                      initial={{ opacity: 0, y: -50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      src={phone.thumbnail}
                      alt={phone.title}
                      className="w-full h-44 object-contain bg-gray-100 p-4"
                    />
                    {/* Product Info */}
                    <div className="p-4 text-center">
                      <motion.h2
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-xl font-bold text-blue-600"
                      >
                        {phone.title}
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-gray-600 text-sm"
                      >
                        Brand: {phone.brand}
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.9 }}
                        className="text-yellow-500 font-semibold text-sm"
                      >
                        ⭐ {phone.rating}
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 1.3 }}
                        className="text-green-600 font-bold text-lg mt-2"
                      >
                        ₹ {phone.price.toLocaleString()}
                      </motion.p>
                      {/* Add to Cart Button */}
                      <motion.button
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 1.6 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(addToCart(phone));
                        }}
                        className="mt-4 bg-green-600 text-white px-6 py-2 rounded-full font-semibold"
                      >
                        🛒 Add to Cart
                      </motion.button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="text-sm flex justify-center mt-8 gap-2">
                {/* Prev Button */}
                <motion.button
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-blue-500 rounded-full text-white"
                >
                  Prev
                </motion.button>

                {/* Page Numbers */}
                {[...Array(totalPages)].map((_, i) => (
                  <motion.button
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    key={i + 1}
                    onClick={() => setPage(i + 1)}
                    className={`px-4 py-2 rounded-full ${
                      page === i + 1
                        ? "bg-blue-600 text-white"
                        : "hover:bg-blue-600 border-2 border-blue-500 hover:text-white"
                    }`}
                  >
                    {i + 1}
                  </motion.button>
                ))}

                {/* Next Button */}
                <motion.button
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                  className="px-4 py-2 bg-blue-500 rounded-full text-white"
                >
                  Next
                </motion.button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Extra sections below product listing */}
      <div className="mt-20">
        <Service />
      </div>
      <div className="mt-20">
        <About />
      </div>
      <div className="mt-20">
        <Contact />
      </div>
    </>
  );
};

export default Home;
