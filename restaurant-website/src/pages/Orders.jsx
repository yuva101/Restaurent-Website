import React, { useState, useEffect } from "react";
import {
  MoreVertical,
  Search,
  Mic,
  Share2,
  Trash2,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const ViewOrders = () => {
  const [orders, setOrders] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("ORDERS")) || [];
    setOrders(savedOrders);
  }, []);

  const deleteOrder = (id) => {
    const updatedOrders = orders.filter((order) => order.id !== id);
    setOrders(updatedOrders);
    localStorage.setItem("ORDERS", JSON.stringify(updatedOrders));
  };

  // ✅ Share Function
  const handleShare = (order) => {
    const text = `Order #${order.id}\nTotal: ރ${
      order.totalPrice || order.total
    }\nItems:\n${order.items
      .map((item) => `${item.qty} x ${item.name}`)
      .join("\n")}`;

    if (navigator.share) {
      navigator.share({
        title: "My Order",
        text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert("Order details copied to clipboard");
    }
  };

  const filteredOrders = orders.filter((order) =>
    order.items.some((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 pt-6">
      {/* <h1 className="text-xl font-semibold mb-10">Your Orders</h1> */}

      {/* Styled Title */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center gap-4 text-gray-500">
          <span className="w-10 h-px bg-gray-400"></span>
          <h2 className="text-xl tracking-[0.4em] font-light uppercase">
            your orders
          </h2>
          <span className="w-10 h-px bg-gray-400"></span>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center bg-white rounded-xl shadow-sm p-3 mb-6">
        <Search size={18} className="text-red-500 mr-2" />
        <input
          type="text"
          placeholder="Search by dish"
          className="flex-1 outline-none text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Mic size={18} className="text-red-500" />
      </div>

      {filteredOrders.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          No orders found.
        </p>
      ) : (
        filteredOrders.map((order) => {
          const totalAmount =
            Number(order.totalPrice || order.total) || 0;

          const formattedDate = order.date
            ? new Date(order.date).toLocaleString()
            : "Date not available";

          return (
            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-md p-5 mb-6 relative"
            >
              {/* ✅ DATE & TIME AT TOP */}
              <div className="text-xs text-gray-500 mb-3">
                {formattedDate}
              </div>

              {/* Top Section */}
              <div className="flex justify-between">
                <div className="flex gap-4">
                  <img
                    src={
                      order.items[0]?.image ||
                      "https://source.unsplash.com/100x100/?food"
                    }
                    alt="food"
                    className="w-20 h-20 rounded-xl object-cover"
                  />

                  <div>
                    <h2 className="font-semibold text-lg">
                      Order #{order.id}
                    </h2>

                    <p className="text-sm text-gray-500 uppercase tracking-wide">
                      {order.orderType || "Delivery"}
                    </p>

                    <span className="inline-block mt-1 px-3 py-1 text-xs rounded-full bg-green-100 text-green-600 font-medium">
                      {order.status || "Delivered"}
                    </span>
                  </div>
                </div>

                {/* 3 Dots */}
                <div className="relative">
                  <MoreVertical
                    className="cursor-pointer"
                    onClick={() =>
                      setOpenMenu(
                        openMenu === order.id ? null : order.id
                      )
                    }
                  />

                  {openMenu === order.id && (
                    <div className="absolute right-0 mt-2 w-44 bg-white shadow-xl rounded-xl p-2 z-10">
                      <div
                        onClick={() => handleShare(order)}
                        className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <Share2 size={16} />
                        Share order
                      </div>

                      {/* ✅ NAVIGATE TO DETAILS PAGE */}
                      <div
                        onClick={() =>
                          navigate(`/order-details/${order.id}`)
                        }
                        className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <FileText size={16} />
                        Order details
                      </div>

                      <div
                        onClick={() => deleteOrder(order.id)}
                        className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer text-red-500"
                      >
                        <Trash2 size={16} />
                        Delete order
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Items List */}
              <div className="mt-5 space-y-2">
                {order.items.map((item) => {
                  const price = Number(item.price) || 0;
                  const qty = Number(item.qty) || 0;
                  const itemTotal = price * qty;

                  return (
                    <div
                      key={item.id}
                      className="flex justify-between items-center text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                        <span>
                          {qty} x {item.name}
                        </span>
                      </div>

                      <span className="font-medium">
                        ރ{itemTotal}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Section */}
              <div className="flex justify-between items-end mt-6 border-t pt-4">
                <div className="text-xs text-gray-500">
                  Order placed on {formattedDate}
                </div>

                <div className="text-right">
                  <p className="text-gray-500 text-xs">
                    Total Amount
                  </p>
                  <p className="font-bold text-lg">
                    ރ{totalAmount}
                  </p>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ViewOrders;