const categories = [
  "Cheese Lava", "Big Big Pizza", "Value Combos",
  "Veg Pizza", "Pizza Mania", "Garlic Bread",
  "No Onion No Garlic", "Cheese Burst", "Beverages"
];

export default function CategoryStrip() {
  return (
    <section className="py-6 px-4">
      <h3 className="font-semibold mb-4">
        Your next bite starts here 🔥

      </h3>

      <div className="flex gap-6 overflow-x-auto">
        {categories.map(cat => (
          <div key={cat} className="text-center min-w-[90px]">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
              className="w-20 h-20 rounded-full object-cover mx-auto"
            />
            <p className="text-xs mt-2">{cat}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
