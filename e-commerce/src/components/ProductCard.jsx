import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    navigate("/cart");
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <div className="border rounded-lg shadow-md p-4 hover:scale-105 transition-transform flex flex-col items-center justify-between w-64 h-[410px] bg-white">
      <div
        className="w-full flex justify-center items-center mb-2"
        style={{ height: "180px" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="object-contain rounded max-h-40 max-w-full"
          style={{
            height: "100%",
            width: "auto",
            maxHeight: "160px",
            maxWidth: "100%",
          }}
        />
      </div>
      <h2 className="text-lg font-semibold mt-2 text-center line-clamp-2 min-h-[48px]">
        {product.name}
      </h2>
      <p className="text-gray-600 mb-2">${product.price}</p>
      <div className="flex flex-col gap-2 w-full mt-auto">
        <button
          onClick={handleAddToCart}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
