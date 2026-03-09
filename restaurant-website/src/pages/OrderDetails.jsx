import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const orders = JSON.parse(localStorage.getItem("ORDERS")) || [];
  const order = orders.find((o) => o.id === id);

  if (!order)
    return <div className="p-6">Order not found</div>;

  const totalAmount =
    Number(order.totalPrice || order.total) || 0;

  const formattedDate = order.date
    ? new Date(order.date).toLocaleString()
    : "Date not available";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            Order Details - #{order.id}
          </h1>

          <button
            onClick={() => navigate(-1)}
            className="text-sm text-red-500"
          >
            ← Back
          </button>
        </div>

        {/* Order Info */}
        <div className="mb-6 text-sm text-gray-600 space-y-1">
          <p><strong>Date:</strong> {formattedDate}</p>
          <p><strong>Order Type:</strong> {order.orderType || "Delivery"}</p>
          <p>
            <strong>Status:</strong>{" "}
            <span className="text-green-600 font-medium">
              {order.status || "Delivered"}
            </span>
          </p>
        </div>

        {/* Items Section */}
        <div className="space-y-4">
          {order.items.map((item) => {
            const price = Number(item.price) || 0;
            const qty = Number(item.qty) || 0;
            const itemTotal = price * qty;

            return (
              <div
                key={item.id}
                className="flex items-center justify-between border rounded-xl p-4"
              >
                <div className="flex items-center gap-4">

                  {/* ✅ IMAGE DISPLAY */}
                  <img
                    src={
                      item.image ||
                      "https://source.unsplash.com/100x100/?food"
                    }
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />

                  <div>
                    <h2 className="font-semibold">
                      {item.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Quantity: {qty}
                    </p>
                    <p className="text-sm text-gray-500">
                      Price: ރ{price}
                    </p>
                  </div>
                </div>

                <div className="font-bold text-lg">
                  ރ{itemTotal}
                </div>
              </div>
            );
          })}
        </div>

        {/* Total Section */}
        <div className="border-t mt-8 pt-6 flex justify-end">
          <div className="text-right">
            <p className="text-gray-500 text-sm">
              Total Amount
            </p>
            <p className="text-2xl font-bold">
              ރ{totalAmount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;