import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Menu from "./pages/Menu";
import GalleryPage from "./pages/GalleryPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import Cart from "./pages/Cart";
import AddressBook from "./pages/AddressBook";
import PaymentMethods from "./pages/PaymentMethods";
import OrderReview from "./pages/OrdersReview";
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetails from "./pages/OrderDetails";
import Checkout from "./pages/Checkout";
import Location from "./pages/Location";
import ProductDetail from "./pages/ProductDetail";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Collections from "./pages/Collections";
import Offerspage from "./pages/Offerspage";


import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:id" element={<Menu />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
<Route path="/location" element={<Location />} />
<Route path="/product/:id" element={<ProductDetail />} />
<Route path="/auth" element={<Auth />} />
<Route path="/profile" element={<Profile />} />
<Route path="/orders" element={<Orders />} />
<Route path="/address" element={<AddressBook />} />
<Route path="/collections" element={<Collections />} />
<Route path="/payment" element={<PaymentMethods />} />
<Route path="/order-review" element={<OrderReview />} />
<Route path="/order-success" element={<OrderSuccess />} />
<Route path="/order-details/:id" element={<OrderDetails />} />
<Route path="/offers" element={<Offerspage />} />

      </Routes>
      <Footer />
    </CartProvider>
  );
} 