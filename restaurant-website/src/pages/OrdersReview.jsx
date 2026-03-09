import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function OrderReview() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("CART_ITEMS")) || [];
  const address = JSON.parse(localStorage.getItem("ADDRESS_DETAILS"));
  const payment = localStorage.getItem("PAYMENT_METHOD");
window.dispatchEvent(new Event("cartUpdated"));
  // ✅ Calculate properly using qty
  const totalPrice = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const placeOrder = () => {
    const orderId = "ORD" + Date.now();

    const fullOrder = {
      id: orderId,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: Number(item.price),
        qty: Number(item.quantity),
      })),
      address,
      payment,
      totalPrice,
      orderType: "Delivery",
      date: new Date().toLocaleString(),
      status: "Delivered",
    };

    const existing =
      JSON.parse(localStorage.getItem("ORDERS")) || [];

    localStorage.setItem(
      "ORDERS",
      JSON.stringify([fullOrder, ...existing])
    );

    clearCart(); // updates context + localStorage
    localStorage.removeItem("PAYMENT_METHOD");

    navigate("/order-success");
  };
const { clearCart } = useCart();
  return (
    <section className="min-h-screen py-24 px-4 bg-gray-100">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold mb-8 text-center">
          Review Your Order
        </h2>

        <div className="mb-6">
          <h3 className="font-semibold text-lg mb-3">Items</h3>

          {cart.map((item, index) => {
            const itemTotal =
              Number(item.price) * Number(item.quantity);

            return (
              <div
                key={index}
                className="flex justify-between items-center mb-4 border-b pb-3"
              >
                {/* ✅ LEFT SIDE: IMAGE + DETAILS */}
                <div className="flex items-center gap-4">
                  
                  {/* ✅ ITEM IMAGE */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />

                  <div>
                    <p className="font-medium">
                      {item.quantity} x {item.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      ރ{item.price} each
                    </p>
                  </div>
                </div>

                {/* ✅ RIGHT SIDE: ITEM TOTAL */}
                <span className="font-semibold">
                  ރ{itemTotal}
                </span>
              </div>
            );
          })}

          <div className="border-t mt-3 pt-3 font-bold flex justify-between text-lg">
            <span>Total</span>
            <span>ރ{totalPrice}</span>
          </div>
        </div>

        <button
          onClick={placeOrder}
          className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg"
        >
          Place Order
        </button>

      </div>
    </section>
  );
}