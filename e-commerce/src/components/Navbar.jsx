import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { cart } = useCart();
  const [showCart, setShowCart] = useState(false);

  // calculate total quantity
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
      {/* Logo */}
      <Link to="/" className="text-2xl font-extrabold tracking-wide">
        My E-Shop
      </Link>

      {/* Links */}
      <div className="flex space-x-8 items-center text-lg font-medium">
        <Link to="/" className="hover:text-gray-200 transition">Home</Link>
        <Link to="/products" className="hover:text-gray-200 transition">Products</Link>
        <Link to="/login" className="hover:text-gray-200 transition">Login</Link>

        {/* Cart Icon */}
        <div
          className="relative cursor-pointer"
          onMouseEnter={() => setShowCart(true)}
          onMouseLeave={() => setShowCart(false)}
        >
          <Link to="/cart" className="relative flex items-center">
            <ShoppingCart className="h-7 w-7" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Cart Preview Dropdown */}
          {showCart && cart.length > 0 && (
            <div className="absolute right-0 mt-3 w-64 bg-white text-gray-800 rounded-lg shadow-lg p-4 z-50">
              <h3 className="font-semibold text-gray-700 border-b pb-2 mb-2">
                Cart Items
              </h3>
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {cart.map((item, index) => (
                  <li key={index} className="flex justify-between items-center">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="text-sm text-gray-500">
                      {item.quantity} × ${item.price}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                to="/cart"
                className="block mt-3 text-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition"
              >
                Go to Cart
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
