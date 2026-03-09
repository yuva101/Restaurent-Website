import { useState, useEffect } from "react";
import {
  CreditCard,
  Trash2,
  Plus,
  Wallet,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PaymentMethods() {
  const navigate = useNavigate();

  const [cards, setCards] = useState([]);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [selectedUPI, setSelectedUPI] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCards =
      JSON.parse(localStorage.getItem("PAYMENTS")) || [];
    setCards(savedCards);

    const savedCart =
      JSON.parse(localStorage.getItem("CART_ITEMS")) || [];
    setCartItems(savedCart);
  }, []);

  // ✅ REAL ORDER TOTAL FROM CART
  const orderAmount = cartItems.reduce(
    (sum, item) =>
      sum + item.price * (item.quantity || 1),
    0
  );

  const discount =
    selectedMethod === "cod" ? 0 : orderAmount * 0.1;

  const finalAmount = orderAmount - discount;

  const addCard = () => {
    if (!cardNumber || !cardName) return;

    const newCard = {
      id: Date.now(),
      cardNumber,
      cardName,
    };

    const updated = [...cards, newCard];
    setCards(updated);
    localStorage.setItem("PAYMENTS", JSON.stringify(updated));

    setCardNumber("");
    setCardName("");
  };

  const deleteCard = (id) => {
    const updated = cards.filter(
      (card) => card.id !== id
    );
    setCards(updated);
    localStorage.setItem("PAYMENTS", JSON.stringify(updated));
  };

  const handlePayment = () => {
    const paymentData = {
      method: selectedMethod,
      upiApp: selectedUPI || null,
      amountPaid:
        selectedMethod === "cod"
          ? orderAmount
          : finalAmount,
    };

    localStorage.setItem(
      "PAYMENT_DETAILS",
      JSON.stringify(paymentData)
    );

    setPaymentSuccess(true);

    setTimeout(() => {
      setPaymentSuccess(false);
      navigate("/order-review");
    }, 1500);
    localStorage.setItem("PAYMENT_METHOD", selectedMethod);
  };

  return (
    <section className="min-h-[80vh] px-4 py-24 bg-gradient-to-br from-orange-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 dark:text-white">
      <div className="max-w-5xl mx-auto">

        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold mb-2">
            💳 Payment Methods
          </h2>
        </div>

        {/* PAYMENT MODE SELECTOR */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {["card", "upi", "cod"].map((method) => (
            <div
              key={method}
              onClick={() => {
                setSelectedMethod(method);
                setSelectedUPI("");
              }}
              className={`cursor-pointer p-6 rounded-xl shadow-md border transition ${
                selectedMethod === method
                  ? "border-orange-500 bg-orange-50 dark:bg-gray-800"
                  : "bg-white dark:bg-gray-800"
              }`}
            >
              <Wallet className="mb-3" />
              <h4 className="font-semibold capitalize">
                {method === "cod"
                  ? "Cash on Delivery"
                  : method}
              </h4>
              {method !== "cod" && (
                <p className="text-green-600 text-sm font-medium">
                  10% Instant Discount
                </p>
              )}
            </div>
          ))}
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg mb-10">
          <h3 className="font-semibold text-lg mb-4">
            Order Summary
          </h3>

          <div className="flex justify-between mb-2">
            <span>Order Amount</span>
            <span>ރ{orderAmount}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600 mb-2">
              <span>Online Discount (10%)</span>
              <span>- ރ{discount}</span>
            </div>
          )}

          <div className="border-t pt-3 flex justify-between font-bold text-lg">
            <span>Payable Amount</span>
            <span>
              ރ
              {selectedMethod === "cod"
                ? orderAmount
                : finalAmount}
            </span>
          </div>
        </div>

        {/* UPI SECTION WITH LOGOS */}
        {selectedMethod === "upi" && (
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg mb-8">
            <h3 className="font-semibold text-lg mb-4">
              Choose UPI App
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              {[
                {
                  name: "Google Pay",
                  logo:
                    "data:image/jpeg;base64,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",
                },
                {
                  name: "PhonePe",
                  logo:
                    "data:image/png;base64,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",
                },
                {
                  name: "Paytm",
                  logo:
                    "data:image/png;base64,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",
                },
                {
                  name: "BHIM",
                  logo:
                    "data:image/png;base64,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",
                },
              ].map((app) => (
                <div
                  key={app.name}
                  onClick={() =>
                    setSelectedUPI(app.name)
                  }
                  className={`cursor-pointer p-4 border rounded-xl text-center transition ${
                    selectedUPI === app.name
                      ? "border-orange-500 shadow-lg"
                      : ""
                  }`}
                >
                  <img
                    src={app.logo}
                    alt={app.name}
                    className="h-10 mx-auto mb-2"
                  />
                  <p className="text-sm font-medium">
                    {app.name}
                  </p>
                </div>
              ))}
            </div>

            {selectedUPI && (
              <button
                onClick={handlePayment}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
              >
                Pay ރ{finalAmount} via {selectedUPI}
              </button>
            )}
          </div>
        )}

        {/* CARD SECTION */}
        {selectedMethod === "card" && (
          <>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg mb-8">
              <h3 className="font-semibold text-lg mb-5">
                Add New Card
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Card Holder Name"
                  value={cardName}
                  onChange={(e) =>
                    setCardName(e.target.value)
                  }
                  className="border p-3 rounded-lg dark:bg-gray-700"
                />
                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(e.target.value)
                  }
                  className="border p-3 rounded-lg dark:bg-gray-700"
                />
              </div>

              <button
                onClick={addCard}
                className="mt-6 w-full bg-orange-500 text-white py-3 rounded-lg"
              >
                <Plus size={18} /> Save Card
              </button>
            </div>

            {cards.length > 0 && (
              <button
                onClick={handlePayment}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
              >
                Pay ރ{finalAmount}
              </button>
            )}
          </>
        )}

        {/* COD SECTION */}
        {selectedMethod === "cod" && (
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center">
            <p className="mb-6">
              Please keep ރ{orderAmount} ready at delivery.
            </p>

            <button
              onClick={handlePayment}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
            >
              Confirm Order (ރ{orderAmount})
            </button>
          </div>
        )}

        {paymentSuccess && (
          <div className="fixed bottom-10 right-10 bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
            <CheckCircle />
            Payment Successful! 🎉
          </div>
        )}
      </div>
    </section>
  );
}