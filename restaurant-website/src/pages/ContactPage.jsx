export default function ContactPage() {
  return (
    <section className="max-w-xl mx-auto px-4 py-28">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

      <form className="space-y-4">
        <input className="w-full border p-2 rounded" placeholder="Name" />
        <input className="w-full border p-2 rounded" placeholder="Email" />
        <textarea className="w-full border p-2 rounded" placeholder="Message" />
        <button className="bg-orange-600 text-white px-6 py-2 rounded">
          Submit
        </button>
      </form>
    </section>
  );
}
