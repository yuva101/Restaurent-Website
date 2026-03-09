import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

const MENU_ITEMS = [
  {
    id: 1,
    name: "Cheese Lava",
    price: 299,
    discount: 20,
    offer: "Flat ₹60 OFF",
    image: "/menu/cheese-lava.jpeg",
    desc: "Hot cheesy lava with premium toppings",
  },
  // you can add more later
];

export default function MenuItemDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const item = MENU_ITEMS.find((i) => i.id === Number(id));

  if (!item) return <p className="p-10">Item not found</p>;

  return (
    <section className="max-w-4xl mx-auto px-4 pt-28 pb-24">
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src={item.image}
          className="rounded-xl w-full h-80 object-cover"
        />

        <div>
          <h1 className="text-3xl font-bold">{item.name}</h1>
          <p className="text-gray-600 mt-2">{item.desc}</p>

          <div className="mt-4">
            <p className="text-xl font-semibold">₹{item.price}</p>
            <p className="text-green-600 font-medium">
              {item.offer} ({item.discount}%)
            </p>
          </div>

          <button
            onClick={() => addToCart(item)}
            className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </section>
  );
}
