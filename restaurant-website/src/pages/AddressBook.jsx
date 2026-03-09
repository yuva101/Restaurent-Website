import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AddressBook() {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    landmark: "",
    type: "Home",
  });

  // Load saved addresses
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("ADDRESSES")) || [];
    setAddresses(saved);
  }, []);

  // Save or Update address
  const handleAddAddress = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.address) return;

    if (editId) {
      const updated = addresses.map((addr) =>
        addr.id === editId ? { ...addr, ...form } : addr
      );

      setAddresses(updated);
      localStorage.setItem("ADDRESSES", JSON.stringify(updated));
      setEditId(null);
    } else {
      const newAddress = {
        id: Date.now(),
        ...form,
      };

      const updated = [newAddress, ...addresses];

      setAddresses(updated);
      localStorage.setItem("ADDRESSES", JSON.stringify(updated));
    }

    setForm({
      name: "",
      phone: "",
      address: "",
      landmark: "",
      type: "Home",
    });

    setShowForm(false);
  };

  const deleteAddress = (id) => {
    const updated = addresses.filter((addr) => addr.id !== id);
    setAddresses(updated);
    localStorage.setItem("ADDRESSES", JSON.stringify(updated));
  };

  const editAddress = (addr) => {
    setForm({
      name: addr.name,
      phone: addr.phone,
      address: addr.address,
      landmark: addr.landmark,
      type: addr.type,
    });

    setEditId(addr.id);
    setShowForm(true);
  };

  return (
    <section className="min-h-screen bg-gray-100 pt-24 px-4">
      {/* ✅ CHANGED HERE */}
      <div className="w-full max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold">Address Book</h1>
          <button
            onClick={() => {
              setShowForm(true);
              setEditId(null);
            }}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm"
          >
            + Add New
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleAddAddress}
            className="bg-white p-4 rounded-xl shadow-md mb-6 space-y-3"
          >
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <textarea
              placeholder="Full Address"
              value={form.address}
              onChange={(e) =>
                setForm({ ...form, address: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              placeholder="Landmark (Optional)"
              value={form.landmark}
              onChange={(e) =>
                setForm({ ...form, landmark: e.target.value })
              }
              className="w-full border p-2 rounded"
            />

            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              className="w-full border p-2 rounded"
            >
              <option>Home</option>
              <option>Work</option>
              <option>Other</option>
            </select>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-green-600 text-white py-2 rounded"
              >
                {editId ? "Update Address" : "Save Address"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditId(null);
                }}
                className="flex-1 bg-gray-300 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {addresses.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">
            No saved addresses yet.
          </p>
        ) : (
          <div className="space-y-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white p-4 rounded-xl shadow-md"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-orange-500">
                    {addr.type}
                  </span>

                  <div className="flex gap-3">
                    <button
                      onClick={() => editAddress(addr)}
                      className="text-blue-500 text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteAddress(addr.id)}
                      className="text-red-500 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <p className="font-medium mt-1">{addr.name}</p>
                <p className="text-sm text-gray-600">
                  {addr.phone}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {addr.address}
                </p>

                {addr.landmark && (
                  <p className="text-sm text-gray-500">
                    Landmark: {addr.landmark}
                  </p>
                )}

                <button
                  onClick={() => {
                    localStorage.setItem(
                      "ADDRESS_DETAILS",
                      JSON.stringify(addr)
                    );
                    navigate("/payment");
                  }}
                  className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium"
                >
                  Deliver Here
                </button>

              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}