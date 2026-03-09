import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    addItem,
    removeItem,
    totalItems,
    totalPrice,
    clearCart
  } = useCart();

  


  const orderType = localStorage.getItem("ORDER_TYPE") || "DELIVERY";
  const deliveryFee = orderType === "DELIVERY" ? 40 : 0;

  const items = Object.values(cart);

  const [orderPlaced, setOrderPlaced] = useState(false);

  if (items.length === 0 && !orderPlaced) {
    return (
      <section className="pt-32 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty 🛒</h2>
        <button
          onClick={() => navigate("/menu")}
          className="bg-orange-500 text-white px-6 py-2 rounded"
        >
          Browse Menu
        </button>
      </section>
    );
  }

  const placeOrder = () => {
    const newOrder = {
      id: Date.now(),
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        image: item.image
      })),
      totalItems,
      totalPrice: totalPrice + deliveryFee,
      orderType,
      date: new Date().toLocaleString(),
      status: "Delivered"
    };

    const existingOrders =
      JSON.parse(localStorage.getItem("ORDERS")) || [];

    localStorage.setItem(
      "ORDERS",
      JSON.stringify([newOrder, ...existingOrders])
    );

    setOrderPlaced(true);

    // ✅ THIS IS THE CORRECT FIX
    clearCart();

    setTimeout(() => {
      navigate("/");
    }, 3000);
  };

  if (orderPlaced) {
    return (
      <section className="pt-32 text-center">
        <h2 className="text-3xl font-bold text-green-600 mb-4">
          🎉 Order Placed Successfully!
        </h2>
        <p className="text-gray-600">
          Your food is being prepared and will be delivered soon 🍽️
        </p>
        <p className="text-sm text-gray-400 mt-2">
          Redirecting to Home...
        </p>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-4 pt-28 pb-24">
      <h2 className="text-3xl font-bold mb-6">Your Order</h2>

      <div className="mb-6 text-sm font-medium text-green-700">
        Order Type: {orderType}
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border p-4 rounded"
          >
            <div className="flex gap-4">
              <img
                src={item.image}
                className="w-20 h-16 rounded object-cover"
              />
              <div>
                <h4 className="font-semibold">{item.name}</h4>
                <p className="text-sm text-gray-500">₹{item.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => removeItem(item.id)}
                className="px-2 border rounded"
              >
                −
              </button>
              <span className="font-semibold">{item.qty}</span>
              <button
                onClick={() => addItem(item)}
                className="px-2 border rounded"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t pt-6 space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Items ({totalItems})</span>
          <span>₹{totalPrice}</span>
        </div>

        <div className="flex justify-between">
          <span>Delivery Fee</span>
          <span>₹{deliveryFee}</span>
        </div>

        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{totalPrice + deliveryFee}</span>
        </div>
      </div>

      <button
  onClick={() => {
    localStorage.setItem(
      "CART_ITEMS",
      JSON.stringify(
        items.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.qty,
          image: item.image,
        }))
      )
    );
    navigate("/address");
  }}
  className="mt-6 w-full bg-orange-500 text-white py-3 rounded text-lg font-semibold"
>
  Continue to Address
</button>
    </section>
  );
}
