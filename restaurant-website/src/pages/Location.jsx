export default function Location() {
  return (
    <section className="pt-32 flex flex-col items-center text-center px-4">
       <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
        Please Visit Le Souq Café Location
      </h1>

      <p className="text-gray-500 mt-2">
        We look forward to serving you at our café ☕🍽️
      </p>

      <img
        src="/gallery/ambience15.jpeg"   // ✅ use your café image
        alt="Le Souq Café"
        className="w-full max-w-xl rounded-lg shadow-lg mb-6"
      />

     
    </section>
  );
}
