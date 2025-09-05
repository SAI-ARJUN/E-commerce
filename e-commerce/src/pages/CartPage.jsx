import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">🛒 Your Cart</h1>
      {cart.length === 0 ? (
        <div className="bg-gray-100 p-8 rounded text-center text-gray-500 text-lg shadow">
          Your cart is empty 🛒
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-white rounded shadow p-4 border"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-contain rounded border"
              />
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.name}</h2>
                <p className="text-gray-600">${item.price}</p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:underline font-semibold"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-6 flex items-center justify-between text-xl font-bold border-t pt-4">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-green-700 shadow"
          >
            Buy Now
          </button>
        </div>
      )}
    </div>
  );
}
