import { useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import CountdownTimer from "../components/CountDownTimer";
import ProductsFromApi from "../components/ProductsFromApi";

export default function Home() {
  // Get unique categories
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Featured sections (only new products)
  const newProducts = products.filter((p) => p.tag === "new");
  const deal = products.find((p) => p.tag === "deal");
  const offers = newProducts.filter(
    (p) => p.category === "Apparel" || p.category === "Electronics"
  );
  const bestSellers = newProducts.filter(
    (p) => p.category === "Footwear" || p.category === "Accessories"
  );

  // Deal countdown
  const dealEnd = new Date();
  dealEnd.setHours(dealEnd.getHours() + 12);

  return (
    <div className="p-6 space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-12 text-center shadow-md">
        <h1 className="text-4xl font-bold mb-4">Welcome to MyShop 🛒</h1>
        <p className="mb-6 text-lg">
          Discover amazing deals, top categories, and best sellers!
        </p>
        <Link
          to="/products"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow hover:scale-105 transition-transform"
        >
          Shop All Products
        </Link>
      </section>

      {/* Categories */}

      <section>
        <h2 className="text-2xl font-bold mb-6 text-indigo-600">
          🗂️ Shop by Category
        </h2>
        <div className="flex flex-wrap gap-4 justify-center mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setSelectedCategory(cat === selectedCategory ? null : cat)
              }
              className={`px-6 py-2 rounded-full font-semibold shadow transition border-2 ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-indigo-100 text-indigo-700 border-indigo-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        {selectedCategory && (
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4 text-indigo-700">
              {selectedCategory} Products
            </h3>
            <div
              className="flex overflow-x-auto gap-6 pb-2"
              style={{ scrollbarWidth: "thin" }}
            >
              {products
                .filter((p) => p.category === selectedCategory)
                .map((product) => (
                  <div
                    key={product.id}
                    className="min-w-[250px] max-w-xs flex-shrink-0"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      {/* Deal of the Day */}
      {deal && (
        <section className="bg-yellow-100 rounded-lg shadow p-8 text-center relative overflow-hidden">
          <h2 className="text-3xl font-bold text-yellow-800 mb-6">
            🌟 Deal of the Day
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
            <img
              src={deal.image}
              alt={deal.name}
              className="w-60 h-40 object-cover rounded-lg shadow-lg hover:scale-105 transition-transform"
            />
            <div className="text-left max-w-md">
              <h3 className="text-2xl font-semibold">{deal.name}</h3>
              <p className="text-gray-700 mb-2">{deal.description}</p>
              <p className="text-lg font-bold text-red-600 mb-4">
                Special Price: ${deal.price}
              </p>
              <Link
                to="/products"
                className="bg-red-500 text-white px-6 py-2 rounded-lg shadow hover:bg-red-600 transition"
              >
                Grab Now
              </Link>
            </div>
          </div>
          <div className="absolute top-4 right-6 text-sm text-red-700 font-bold">
            <CountdownTimer endTime={dealEnd} />
          </div>
        </section>
      )}

      {/* New Products by Category */}
      {newProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6 text-pink-600">
            � New Arrivals
          </h2>
          <div
            className="flex overflow-x-auto gap-6 pb-2"
            style={{ scrollbarWidth: "thin" }}
          >
            {newProducts.map((product) => (
              <div
                key={product.id}
                className="min-w-[250px] max-w-xs flex-shrink-0"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>
      )}
      {/* Products fetched from API (demo) */}
      <ProductsFromApi />
    </div>
  );
}
