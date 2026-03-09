export default function GalleryPage() {
  const images = [
    "/gallery/ambience1.jpeg",
    "/gallery/ambience2.jpeg",
    "/gallery/ambience3.jpeg",
    "/gallery/ambience7.jpeg",
    "/gallery/ambience5.jpeg",
    "/gallery/ambience4.jpeg",
    "/gallery/ambience6.jpeg",
    "/gallery/ambience8.jpeg",
  ];

  return (
<section className="max-w-5xl mx-auto px-4 pt-28 pb-24">
      <h2 className="text-3xl font-bold mb-6">Our Gallery</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Gallery image ${index + 1}`}
            className="rounded-lg w-full h-48 object-cover shadow"
          />
        ))}
      </div>
    </section>
  );
}
