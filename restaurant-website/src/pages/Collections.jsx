import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

export default function Collections() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("FAVORITES")) || [];
    setFavorites(saved);
  }, []);

  return (
    <section className="min-h-screen bg-gray-100 pt-24 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-6">Your Collections</h1>

        {favorites.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <Heart size={40} className="mx-auto text-gray-400 mb-3" />
            <p className="text-gray-500">
              You haven't added any favorites yet
            </p>
          </div>
        ) : (
          favorites.map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow mb-4 flex items-center gap-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  ₹{item.price}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
