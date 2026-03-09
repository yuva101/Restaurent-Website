import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import {
  UserCircle,
  X,
  Package,
  MapPin,
  CreditCard,
  LogOut,
  Moon,
  Menu,
  Home,
  Info,
  Image,
  Phone,
} from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const userData = JSON.parse(localStorage.getItem("user"));

  const checkLoginStatus = () => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  };

  useEffect(() => {
    checkLoginStatus();
    window.addEventListener("storage", checkLoginStatus);
    window.addEventListener("focus", checkLoginStatus);
    return () => {
      window.removeEventListener("storage", checkLoginStatus);
      window.removeEventListener("focus", checkLoginStatus);
    };
  }, []);

  /* Dark Mode */
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setProfileOpen(false);
    navigate("/");
  };

  const handleNavigation = (path) => {
    navigate(path);
    setProfileOpen(false);
    setMenuOpen(false);
  };

  const navLinks = [
    { path: "/", name: "Home", icon: Home },
    { path: "/menu", name: "Menu", icon: Package },
    { path: "/gallery", name: "Gallery", icon: Image },
    { path: "/about", name: "About", icon: Info },
    { path: "/contact", name: "Contact", icon: Phone },
  ];

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 shadow z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

          {/* MOBILE MENU ICON */}
          <Menu
            size={26}
            className="md:hidden cursor-pointer dark:text-white"
            onClick={() => setMenuOpen(true)}
          />

          {/* LOGO */}
          <div className="flex-1 flex justify-center md:justify-start">
            <img
              src="https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Lesouqcafe.png"
              alt="Logo"
              className="cursor-pointer w-28 md:w-36 h-10 md:h-12"
              onClick={() => {
                navigate("/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-600 font-semibold"
                    : "text-gray-600 dark:text-gray-300 hover:text-orange-600"
                }
              >
                {item.name}
              </NavLink>
            ))}

            {!isLoggedIn ? (
              <button
                onClick={() => navigate("/auth")}
                className="ml-4 border border-orange-500 text-orange-500 px-4 py-1.5 rounded-lg hover:bg-orange-500 hover:text-white transition"
              >
                Sign In
              </button>
            ) : (
              <UserCircle
                size={28}
                className="ml-4 cursor-pointer dark:text-white"
                onClick={() => navigate("/profile")}
              />
            )}
          </nav>

          {/* MOBILE PROFILE ICON */}
          {isLoggedIn && (
            <UserCircle
              size={26}
              className="md:hidden cursor-pointer dark:text-white"
              onClick={() => navigate("/profile")}
            />
          )}
        </div>
      </header>

      {(menuOpen || profileOpen) && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => {
            setMenuOpen(false);
            setProfileOpen(false);
          }}
        />
      )}

      {/* MOBILE LEFT SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white dark:bg-gray-800 shadow-xl z-50 transform transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 border-b dark:border-gray-700 flex justify-between items-center">
          <img
            src="https://lesouqcafe.frequentjobs.in/wp-content/uploads/2024/09/Lesouqcafe.png"
            alt="logo"
            className="w-24"
          />
          <X
            size={22}
            className="cursor-pointer dark:text-white"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <div className="p-5 space-y-4 text-gray-700 dark:text-white">

          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className="flex items-center gap-3 cursor-pointer hover:text-orange-500 transition"
              >
                <Icon size={18} />
                {item.name}
              </div>
            );
          })}

          <hr className="dark:border-gray-600" />

          {!isLoggedIn ? (
            <button
              onClick={() => handleNavigation("/auth")}
              className="w-full mt-3 border border-orange-500 text-orange-500 py-2 rounded-lg hover:bg-orange-500 hover:text-white transition"
            >
              Sign In
            </button>
          ) : (
            <div
              onClick={handleLogout}
              className="flex items-center gap-3 cursor-pointer text-red-500 hover:text-red-600 mt-3"
            >
              <LogOut size={18} />
              Sign Out
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP RIGHT PROFILE SIDEBAR (UNCHANGED) */}
    </>
  );
}