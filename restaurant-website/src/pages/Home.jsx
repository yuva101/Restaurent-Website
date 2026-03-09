import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useRef,useState,useEffect } from "react";

export default function Home() {
  
  const categories = [
    { id:"1",price:"250",name: "Biryani ", img: "https://images.pexels.com/photos/35287414/pexels-photo-35287414.jpeg" },
    { id:"2",price:"200",name: "Combos", img: "https://images.pexels.com/photos/27819648/pexels-photo-27819648.jpeg" },
    { id:"3",price:"499",name: "Starters", img: "https://images.pexels.com/photos/4323057/pexels-photo-4323057.jpeg" },
    { id:"4",price:"99",name: "Rice", img: "https://images.pexels.com/photos/343871/pexels-photo-343871.jpeg" },
    { id:"5",price:"150",name: "Snacks", img: "https://images.pexels.com/photos/1475/food-vegetables-italian-restaurant.jpg" },
    { id:"6",price:"225",name: "Pizza", img: " https://images.pexels.com/photos/3762075/pexels-photo-3762075.jpeg" },
    { id:"7",price:"190",name: "Grilled ", img: "https://images.pexels.com/photos/2233730/pexels-photo-2233730.jpeg" },
    { id:"8",price:"240",name: "Kotthu", img: "https://images.pexels.com/photos/35071814/pexels-photo-35071814.jpeg" },
    { id:"9",price:"450",name: "Indian Corner ", img: "https://images.pexels.com/photos/5410418/pexels-photo-5410418.jpeg" },
    { id:"10",price:"99",name:"Noodles ", img: "https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Noodles-1.png" },
    { id:"11",price:"99",name: " Spaghetti & Pasta", img: "https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg" },
    { id:"12",price:"99",name: "Drinks", img: "https://images.pexels.com/photos/2946496/pexels-photo-2946496.jpeg" },
    { id:"13",price:"99",name: "Desserts", img: "https://images.pexels.com/photos/47062/bananas-dessert-ice-cream-fruit-47062.jpeg" },
    { id:"14",price:"99",name: "Salad", img: "https://images.pexels.com/photos/3743537/pexels-photo-3743537.jpeg" },
    { id:"15",price:"99",name: "Sandwich & Toast", img: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg" },
    { id:"16",price:"99",name: "Milkshakes ", img: "https://images.pexels.com/photos/6463666/pexels-photo-6463666.jpeg" },
  ];    

 const navigate = useNavigate();
 const sliderRef = useRef(null);

 /* ================= NEW BANNER SLIDER ================= */

 const [currentSlide, setCurrentSlide] = useState(0);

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
    subtitle: "On Orders Above 299",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
  },
  {
    id: 4,
    title: "Weekend Special",
    subtitle: "20% OFF On Combos",
    image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
  },
  {
    id: 5,
    title: "Pizza Festival",
    subtitle: "Cheesy Deals All Day",
    image: "https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg"
  },
  {
    id: 6,
    title: "Burger Treat",
    subtitle: "Grab Your Favourite Burger",
    image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
  },
  {
    id: 7,
    title: "Snack Time",
    subtitle: "Hot & Crispy Snacks",
    image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg"
  },
  {
    id: 8,
    title: "Grill Specials",
    subtitle: "Freshly Grilled Every Day",
    image: "https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg"
  },
  {
    id: 9,
    title: "Dessert Heaven",
    subtitle: "Sweet Treats Await",
    image: "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg"
  },
  {
    id: 10,
    title: "Refreshing Drinks",
    subtitle: "Cool Down With Fresh Juices",
    image: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg"
  },
  {
    id: 11,
    title: "Pasta Lovers",
    subtitle: "Italian Taste at Le Souq",
    image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg"
  },
  {
    id: 12,
    title: "Noodle Nights",
    subtitle: "Asian Street Style Noodles",
    image: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg"
  },
  {
    id: 13,
    title: "Milkshake Mania",
    subtitle: "Thick & Creamy Shakes",
    image: "https://images.pexels.com/photos/12365249/pexels-photo-12365249.jpeg"
  },
  {
    id: 14,
    title: "Healthy Salads",
    subtitle: "Fresh & Nutritious",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
  },
  {
    id: 15,
    title: "Sandwich Specials",
    subtitle: "Toasted To Perfection",
    image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg"
  }
];

 useEffect(() => {
   const interval = setInterval(() => {
     setCurrentSlide(prev =>
       prev === OFFER_BANNERS.length - 1 ? 0 : prev + 1
     );
   }, 3000);

   return () => clearInterval(interval);
 }, []);

 return (
  <main className="bg-white overflow-x-hidden">

    {/* DINING / TAKEAWAY / DELIVERY */}
    <section className="max-w-7xl mx-auto px-4 pt-24 pb-3">
      <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">

        <div
          className="border bg-[#ffa5ab] rounded-lg p-3 sm:p-4 text-center hover:shadow-md transition cursor-pointer"
          onClick={() => {
            setOrderType("DELIVERY");
            localStorage.setItem("ORDER_TYPE", "DELIVERY");
            navigate("/menu");
          }}
        >
          <h3 className="text-base sm:text-lg font-semibold">Delivery</h3>
          <p className="text-xs sm:text-sm text-gray-600">
            Food delivered to your door
          </p>
        </div>

        <div className="border bg-[#da627d] rounded-lg p-3 sm:p-4 text-center hover:shadow-md transition cursor-pointer">
          <h3 className="text-base sm:text-lg font-semibold">Takeaway</h3>
          <p className="text-xs sm:text-sm text-gray-600">
            Quick pickup from store
          </p>
        </div>

        <div
          className="border bg-[#a53860] rounded-lg p-3 sm:p-4 text-center hover:shadow-md transition cursor-pointer"
          onClick={() => navigate("/location")}
        >
          <h3 className="text-base sm:text-lg font-semibold">Din-in</h3>
          <p className="text-xs sm:text-sm text-gray-600">
            Enjoy dining at our café
          </p>
        </div>

      </div>
    </section>

    {/* CATEGORY STRIP */}
    <section className="max-w-7xl mx-auto px-4 pt-2 pb-8">
      <h2 className="text-base sm:text-lg font-semibold mb-3">
        Your next bite starts here 🍗🍕🥐...
      </h2>

      <div
        ref={sliderRef}
        className="grid gap-6 grid-rows-2 grid-flow-col auto-cols-[120px] overflow-x-auto scrollbar-hide md:flex md:flex-nowrap"
      >
        {categories.map((item) => (
          <div key={item.id} className="md:w-auto flex-shrink-0 text-center cursor-pointer">
            <img
              src={item.img}
              alt={item.name}
              className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full object-cover shadow"
              onClick={() => navigate(`/menu?category=${encodeURIComponent(item.name.trim())}`)}
            />
            <p className="mt-2 text-xs sm:text-sm font-medium">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </section>

     {/* ===== OFFER BANNER HEADER ===== */}
<div className="max-w-6xl mx-auto flex justify-between items-center px-4 mb-3">

  <h2 className="text-lg font-semibold">
    Exclusive Offers
  </h2>

  <button
    onClick={() => navigate("/offers")}
    className="text-sm text-blue-600 font-medium hover:underline"
  >
    View All
  </button>

</div>

{/* ===== NEW OFFER BANNER SLIDER ===== */}
<div className="relative max-w-6xl mx-auto mb-10 overflow-hidden rounded-xl shadow-lg h-[180px]">

  {OFFER_BANNERS.map((banner, index) => (
    <div
      key={banner.id}
      className={`absolute inset-0 transition-opacity duration-700 ${
        index === currentSlide ? "opacity-100" : "opacity-0"
      }`}
    >

      <img
        src={banner.image}
        alt={banner.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white text-center px-6">
        <h3 className="text-xl sm:text-2xl font-bold">
          {banner.title}
        </h3>

        <p className="mt-1 text-sm sm:text-base">
          {banner.subtitle}
        </p>
      </div>

    </div>
  ))}

  {/* Slider Dots */}
  <div className="absolute bottom-2 right-4 flex gap-2">
    {OFFER_BANNERS.map((_, index) => (
      <div
        key={index}
        className={`w-2 h-2 rounded-full ${
          index === currentSlide ? "bg-orange-500" : "bg-white/50"
        }`}
      />
    ))}
  </div>

</div>

    {/* GALLERY */}
    <section className="bg-[#f7f2d9] py-10">
      

     

      <h2 className="text-center text-2xl sm:text-3xl font-bold mb-6">
        Our <span className="text-orange-500">Gallery</span>
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 px-4">
        {[
          "/gallery/ambience15.jpeg",
          "/gallery/ambience13.jpeg",
          "/gallery/ambience12.jpeg",
          "/gallery/ambience10.jpeg",
        ].map((img, index) => (
          <img
            key={index}
            src={img}
            className="rounded-lg h-32 sm:h-40 w-full object-cover shadow"
            alt="gallery"
          />
        ))}
      </div>
    </section>

    {/* ABOUT */}
    <section className="bg-[#f7f2d9] py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-4 items-center">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold mb-4">
            About Le Souq Café
          </h3>
          <p className="text-sm sm:text-base text-gray-700 mb-4">
            Founded in 2016, Le Souq Café brings authentic flavours inspired by
            traditional recipes passed down through generations.
          </p>
          <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm sm:text-base">
            Visit Us Today
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
          className="rounded-lg shadow-lg h-56 sm:h-64 w-full object-cover"
          alt="about"
        />
      </div>
    </section>

  </main>
 );
}