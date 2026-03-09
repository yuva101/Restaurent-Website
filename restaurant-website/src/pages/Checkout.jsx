import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const navigate = useNavigate();
  const { clearCart, totalPrice } = useCart();

  const orderType = localStorage.getItem("ORDER_TYPE") || "DELIVERY";

  const placeOrder = () => {
    alert("🎉 Order placed successfully!");
    clearCart();
    navigate("/");
  };

  return (
    <section className="max-w-3xl mx-auto px-4 pt-28 pb-20">
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>

      <p className="mb-4">
        Order Type:
        <span className="ml-2 font-semibold text-green-600">
          {orderType}
        </span>
      </p>

      {orderType === "DELIVERY" && (
        <textarea
          placeholder="Enter delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full border rounded p-3 mb-6"
        />
      )}

      <p className="text-lg font-semibold mb-4">
        Payable Amount: ₹{totalPrice}
      </p>

      <button
        onClick={placeOrder}
        className="bg-orange-600 text-white px-6 py-3 rounded"
      >
        Place Order
      </button>
    </section>
  );
}
