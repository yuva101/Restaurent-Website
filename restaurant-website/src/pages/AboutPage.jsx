export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-28 grid md:grid-cols-2 gap-10">
      <div>
        <h2 className="text-3xl font-bold mb-4">
          About Le Souq Café
        </h2>
        <p className="text-gray-600">
          Established in 2016, Le Souq Café is a celebration of timeless flavors
          and contemporary craft. Inspired by traditional recipes and elevated
          through modern presentation, we create an experience where every dish
          tells a story of quality, passion, and authenticity.
        </p>
      </div>

      <img
        src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
        className="rounded-xl shadow w-full h-80 object-cover"
      />
    </section>
  );
}
