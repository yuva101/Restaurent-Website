import { useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import categories from "../data/categories"; // adjust path if needed

export default function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search).get("q") || "";

  // 🔹 FILTER STATES
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [sortOption, setSortOption] = useState("");

  // 🔹 GET UNIQUE CATEGORY LIST
  const uniqueCategories = ["ALL", ...new Set(categories.map(item => item.category))];

  // 🔹 FILTER LOGIC
  const filteredItems = useMemo(() => {
    let results = categories.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );

    // Category filter
    if (selectedCategory !== "ALL") {
      results = results.filter(item => item.category === selectedCategory);
    }

    // Min price
    if (minPrice !== "") {
      results = results.filter(item => item.price >= Number(minPrice));
    }

    // Max price
    if (maxPrice !== "") {
      results = results.filter(item => item.price <= Number(maxPrice));
    }

    // Sorting
    if (sortOption === "low") {
      results.sort((a, b) => a.price - b.price);
    }
    if (sortOption === "high") {
      results.sort((a, b) => b.price - a.price);
    }

    return results;
  }, [query, minPrice, maxPrice, selectedCategory, sortOption]);

  return (
    <main className="bg-[#fffaf4] min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold mb-6">
          Results for 
          <span className="text-orange-500"> "{query}"</span>
        </h2>

        {/* 🔹 FILTER SECTION */}
        <div className="bg-white p-6 rounded-xl shadow mb-8 grid md:grid-cols-4 gap-4">

          {/* Category */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border p-2 rounded"
          >
            {uniqueCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Min Price */}
          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="border p-2 rounded"
          />

          {/* Max Price */}
          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border p-2 rounded"
          />

          {/* Sort */}
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>

        </div>

        {/* 🔹 RESULTS COUNT */}
        <p className="mb-6 text-gray-600">
          {filteredItems.length} item(s) found
        </p>

        {/* 🔹 PRODUCT GRID */}
        {filteredItems.length === 0 ? (
          <p className="text-gray-500 text-lg">
            No matching dishes found.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition cursor-pointer overflow-hidden"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2">
                    {item.name}
                  </h3>

                  <p className="text-orange-500 font-bold text-lg mb-3">
                    ₹{item.price}
                  </p>

                  <p className="text-gray-600 text-sm">
                    Crafted with rich flavors and premium ingredients — 
                    a perfect choice to satisfy your cravings today.
                  </p>

                  <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}