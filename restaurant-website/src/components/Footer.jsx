export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-6">
        <div>
          <h3 className="text-white font-bold mb-2">Le Souq Café</h3>
          <p>Authentic flavours since 2016.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Company</h4>
          <p>About</p>
          <p>Careers</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Contact</h4>
          <p>support@lesouq.com</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Social</h4>
          <p>Instagram</p>
          <p>Facebook</p>
        </div>
      </div>
      <p className="text-center text-sm py-4">
        © 2026 Restaurant. All rights reserved.
      </p>
    </footer>
  );
}
