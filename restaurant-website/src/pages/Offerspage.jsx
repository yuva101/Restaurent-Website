import { useNavigate } from "react-router-dom";

export default function OffersPage() {

  const navigate = useNavigate();

  const OFFER_BANNERS = [
    {
      id: 1,
      title: "Flat 30% OFF",
      subtitle: "On All Biryani Orders",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
    },
    {
      id: 2,
      title: "Buy 1 Get 1 Free",
      subtitle: "Selected Pizzas Only",
      image: "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg"
    },
    {
      id: 3,
      title: "Free Dessert",
      subtitle: "On Orders Above ₹299",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    },
    {
      id: 4,
      title: "Weekend Special",
      subtitle: "Flat 25% OFF on Combos",
      image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
    },
    {
      id: 5,
      title: "Family Pack Offer",
      subtitle: "Save ₹150 on Family Meals",
      image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
    },
    {
      id: 6,
      title: "Free Delivery",
      subtitle: "On Orders Above ₹199",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
    },
    {
      id: 7,
      title: "Lunch Time Deal",
      subtitle: "Get 20% OFF 12PM-3PM",
      image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
    },
    {
      id: 8,
      title: "Pizza Fiesta",
      subtitle: "Buy 2 Pizzas Save ₹120",
      image: "https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg"
    },
    {
      id: 9,
      title: "Dessert Delight",
      subtitle: "Free Brownie on Orders ₹399+",
      image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg"
    },
    {
      id: 10,
      title: "Midnight Cravings",
      subtitle: "Late Night Snacks 15% OFF",
      image: "https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg"
    },
    {
      id: 11,
      title: "Student Offer",
      subtitle: "Flat ₹50 OFF with ID",
      image: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg"
    },
    {
      id: 12,
      title: "Grill Festival",
      subtitle: "Flat 20% OFF on Grilled Items",
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg"
    },
    {
      id: 13,
      title: "Milkshake Madness",
      subtitle: "Buy 1 Get 1 on Milkshakes",
      image: "https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg"
    },
    {
      id: 14,
      title: "Snack Attack",
      subtitle: "Flat ₹40 OFF on Snacks",
      image: "https://images.pexels.com/photos/1475/food-vegetables-italian-restaurant.jpg"
    },
    {
      id: 15,
      title: "Mega Saver Deal",
      subtitle: "Flat 35% OFF Today Only",
      image: "https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg"
    }
  ];

  return (
    <section className="max-w-6xl mx-auto pt-24 pb-10 px-4">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Latest Offers & Deals
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {OFFER_BANNERS.map((banner) => (
          <div
            key={banner.id}
            className="rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-4 bg-white">
              <h3 className="text-lg font-semibold">
                {banner.title}
              </h3>

              <p className="text-gray-600 text-sm mt-1">
                {banner.subtitle}
              </p>
            </div>
          </div>
        ))}

      </div>

    </section>
  );
}