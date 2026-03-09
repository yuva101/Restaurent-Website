import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ALL_ITEMS } from "./Menu";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const cartContext = useCart() || {};
  const cart = cartContext.cart || cartContext.cartItems || {};
  const addItem = cartContext.addItem || cartContext.addToCart;
  const removeItem = cartContext.removeItem || cartContext.removeFromCart;

  const product = ALL_ITEMS.find(
    item => item.id === Number(id)
  );

  if (!product) return null;

  const qty = cart[product.id]?.qty || 0;

  // 🔹 ADD TO CART & GO TO CART PAGE
  const handleAddAndGoToCart = () => {
    if (qty === 0) {
      addItem?.(product);
    }
    navigate("/cart");
  };

  return (
    <section className="max-w-4xl mx-auto px-4 pt-28 pb-20">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-orange-600 font-semibold"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">

        {/* IMAGE */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 object-cover rounded-lg shadow"
          />

          {/* 🔥 HIGHLIGHT BADGE */}
          <span className="absolute top-4 left-4 bg-orange-500 text-white text-sm px-3 py-1 rounded-full shadow">
            Chef’s Special
          </span>
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold mb-2">
            {product.name}
          </h1>

          {/* ⭐ ATTRACTIVE TAGLINE */}
          <p className="text-orange-600 font-medium mb-4">
            A customer-favorite crafted to perfection ✨
          </p>

          <p className="text-gray-600 mb-4">
            {product.desc}
          </p>

          <p className="text-2xl font-semibold mb-6">
            ₹{product.price}
          </p>

          {/* ❤️ WHY YOU’LL LOVE THIS */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold mb-2">
              Why you’ll love this
            </h3>
            <ul className="text-sm text-gray-700 list-disc ml-5 space-y-1">
              <li>Prepared using premium quality ingredients</li>
              <li>Perfect balance of taste and freshness</li>
              <li>Highly recommended by our regular customers</li>
            </ul>
          </div>

          {/* ADD TO CART → NAVIGATE */}
          <button
            onClick={handleAddAndGoToCart}
            className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg mb-4 w-full md:w-auto hover:bg-green-700 transition"
          >
            ADD TO CART
          </button>

          {/* QUANTITY CONTROL */}
          {qty > 0 && (
            <div className="flex items-center gap-4 bg-white border rounded px-4 py-2 w-fit shadow">
              <button
                onClick={() => removeItem?.(product.id)}
                className="text-xl font-bold px-3"
              >
                −
              </button>

              <span className="text-lg font-semibold">
                {qty}
              </span>

              <button
                onClick={() => addItem?.(product)}
                className="text-xl font-bold text-green-600 px-3"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}