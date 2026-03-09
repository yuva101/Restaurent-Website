import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  Package,
  MapPin,
  Heart,
  HelpCircle,
  LogOut,
  Edit,
  Gift,
  Flame,
  Crown,
  CreditCard,
  Settings,
  User,
  Moon,
} from "lucide-react";
import Orders from "../pages/Orders";
import Address from "../pages/AddressBook";
import Payment from "../pages/PaymentMethods";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [collapsed, setCollapsed] = useState(false);
const [settingsOpen, setSettingsOpen] = useState(false);

  const [stats, setStats] = useState({
    orders: 0,
    favorites: 0,
    addresses: 0,
  });

  const [darkMode, setDarkMode] = useState(false);

  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    email: "",
      phone: "",
    birthday: "",
    identity: "",
  });
const [activeSection, setActiveSection] = useState("profile");
  useEffect(() => {
    const phone = localStorage.getItem("user");
    const registeredUser = localStorage.getItem("registeredUser");
const storedName = localStorage.getItem("userName");
const storedEmail = localStorage.getItem("userEmail");
    if (!phone) {
      navigate("/auth?mode=login");
      return;
    }

    const savedOrders =
      JSON.parse(localStorage.getItem("ORDERS")) || [];

    const savedAddresses =
      JSON.parse(localStorage.getItem("ADDRESSES")) || [];

    setStats({
      orders: savedOrders.length,
      favorites: 5,
      addresses: savedAddresses.length,
    });

    const savedProfile =
      JSON.parse(localStorage.getItem("PROFILE_DETAILS")) || {};

    setProfileData({
      firstName: savedProfile.firstName || "",
      lastName: savedProfile.lastName || "",
      email: savedProfile.email || storedEmail||"",
        phone: savedProfile.phone || phone,

      birthday: savedProfile.birthday || "",
      identity: savedProfile.identity || "",
    });

   setUser({
  name: storedName || registeredUser || "Foodie User",
  email: storedEmail || `${registeredUser || "user"}@gmail.com`,
  phone,
});
  }, [navigate]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add("dark");
      document.body.style.color = "white";
    } else {
      document.documentElement.classList.remove("dark");
      document.body.style.color = "black";
    }
  };

  const saveProfile = () => {
    localStorage.setItem(
      "PROFILE_DETAILS",
      JSON.stringify(profileData)
    );

    alert("Profile Updated Successfully");
  };

  if (!user) return null;

  return (
    <section
      className={`min-h-screen pt-24 pb-10 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >

{/* ================= MOBILE VIEW ================= */}

<div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden md:hidden">

<div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">

<div className="flex items-center gap-4">

<div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold">
{user.name.charAt(0)}
</div>

<div>
<h2 className="text-xl font-semibold">
Heyy, {user.name} 👋
</h2>

<p className="text-sm opacity-90">
{user.email}
</p>

<div className="flex items-center gap-2 mt-1 text-yellow-300 text-sm">
<Crown size={14}/>
Foodie Member - {user.name}
</div>

</div>
</div>

<button
onClick={() => navigate("/edit-profile")}
className="mt-4 flex items-center gap-2 text-sm bg-white/20 px-3 py-1 rounded-full"
>
<Edit size={14}/>
Edit Profile
</button>

</div>

<div className="flex justify-around py-4 border-b text-center">

<div>
<p className="text-lg font-bold">{stats.orders}</p>
<p className="text-xs text-gray-500">Orders</p>
</div>

<div>
<p className="text-lg font-bold">{stats.favorites}</p>
<p className="text-xs text-gray-500">Favorites</p>
</div>

<div>
<p className="text-lg font-bold">{stats.addresses}</p>
<p className="text-xs text-gray-500">Addresses</p>
</div>

</div>

<div className="p-4 space-y-3">

<div
onClick={() => navigate("/orders")}
className="flex justify-between p-4 hover:bg-gray-50 cursor-pointer"
>
<span>Your Orders</span> ›
</div>

<div
onClick={() => navigate("/address")}
className="flex justify-between p-4 hover:bg-gray-50 cursor-pointer"
>
<span>Address Book</span> ›
</div>

<div
onClick={() => navigate("/payment")}
className="flex justify-between p-4 hover:bg-gray-50 cursor-pointer"
>
<span>Payment Methods</span> ›
</div>

<div className="flex justify-between p-4 cursor-pointer">
<span>Settings</span>
<button onClick={toggleDarkMode}>
<Moon size={18}/>
</button>
</div>

<div
onClick={()=>{
localStorage.removeItem("user");
navigate("/");
}}
className="flex justify-between p-4 text-red-500 hover:bg-red-50 cursor-pointer"
>
<span>Sign Out</span> ›
</div>

</div>

</div>

{/* ================= DESKTOP VIEW ================= */}

<div className="hidden md:flex max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden gap-6 p-6">
<div
className={`border-r bg-white transition-all duration-300 ${
collapsed ? "w-16" : "w-[220px]"
} p-4 sticky top-24 h-[calc(100vh-120px)] overflow-y-auto`}
>

{/* Sidebar Header */}
<div className="flex items-center justify-between mb-6">

{!collapsed && (
<h2 className="text-lg font-semibold">
My Account
</h2>
)}

<button
onClick={() => setCollapsed(!collapsed)}
className="text-gray-500 text-xl"
>
{collapsed ? "☰" : "✕"}
</button>

</div>

<SidebarItem
icon={<User size={18}/>}
label="Profile"
collapsed={collapsed}
active={activeSection==="profile"}
onClick={()=>setActiveSection("profile")}
/>

<SidebarItem
icon={<Package size={18}/>}
label="Your Orders"
collapsed={collapsed}
active={activeSection==="orders"}
onClick={()=>setActiveSection("orders")}
/>

<SidebarItem
icon={<MapPin size={18}/>}
label="Address Book"
collapsed={collapsed}
active={activeSection==="address"}
onClick={()=>setActiveSection("address")}
/>

<SidebarItem
icon={<CreditCard size={18}/>}
label="Payment Methods"
collapsed={collapsed}
active={activeSection==="payment"}
onClick={()=>setActiveSection("payment")}
/>
{/* SETTINGS SECTION */}

<div className="mt-4">

<div
onClick={()=>setSettingsOpen(!settingsOpen)}
className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all hover:bg-gray-100`}
>

<Settings size={18}/>

{!collapsed && (
<>
<span className="flex-1">Settings</span>
<span>{settingsOpen ? "▾" : "▸"}</span>
</>
)}

</div>

{settingsOpen && !collapsed && (

<div className="ml-8 mt-2 flex items-center justify-between">

<span className="text-sm">Dark Mode</span>

<button
onClick={toggleDarkMode}
className={`w-10 h-5 rounded-full transition ${
darkMode ? "bg-green-500" : "bg-gray-300"
}`}
>

<div
className={`w-4 h-4 bg-white rounded-full transform transition ${
darkMode ? "translate-x-5" : "translate-x-1"
}`}
/>

</button>

</div>

)}

</div>

<div
onClick={()=>{
localStorage.removeItem("user");
navigate("/");
}}
className="flex items-center gap-3 text-red-500 cursor-pointer pt-6"
>
<LogOut size={18}/>
{!collapsed && "Sign Out"}
</div>

</div>

{/* RIGHT CONTENT */}

<div className="flex-1 px-10 py-6 overflow-y-auto">

{activeSection === "profile" && (

<>
<h2 className="text-3xl font-semibold mb-6">
{profileData.firstName || user.name}🤩😋
</h2>
<div className="grid grid-cols-2 gap-6">

<Input
label="First Name"
value={profileData.firstName}
onChange={(e)=>setProfileData({...profileData,firstName:e.target.value})}
/>

<Input
label="Last Name"
value={profileData.lastName}
onChange={(e)=>setProfileData({...profileData,lastName:e.target.value})}
/>

<Input
label="Email Address"
value={profileData.email}
onChange={(e)=>setProfileData({...profileData,email:e.target.value})}
/>

<Input
label="Mobile Number"
value={profileData.phone}
onChange={(e)=>setProfileData({...profileData,phone:e.target.value})}
/>

<Input
label="Birthday"
type="date"
value={profileData.birthday}
onChange={(e)=>setProfileData({...profileData,birthday:e.target.value})}
/>

</div>

<div className="mt-6">

<label className="block mb-2">
Identity
</label>

<select
value={profileData.identity}
onChange={(e)=>setProfileData({...profileData,identity:e.target.value})}
className="border p-2 rounded w-60"
>
<option>Select</option>
<option>Mrs.</option>
<option>Mr.</option>
</select>

</div>

<button
onClick={saveProfile}
className="mt-8 bg-red-500 text-white px-6 py-2 rounded"
>
Save Changes
</button>

</>

)}

{activeSection === "orders" && <Orders />}

{activeSection === "address" && <Address />}

{activeSection === "payment" && <Payment />}

</div>

</div>

</section>

);
}

function SidebarItem({ icon, label, onClick, collapsed, active }) {

return (

<div
onClick={onClick}
className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all
${active ? "bg-gray-200 font-medium" : "hover:bg-gray-100"}
`}
>

{icon}

{!collapsed && <span>{label}</span>}

</div>

);

}

function Input({ label, ...props }) {
return (
<div>
<label className="block mb-2">{label}</label>

<input
{...props}
className="border p-2 rounded w-full"
/>

</div>
);
}