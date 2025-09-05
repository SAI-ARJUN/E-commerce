// src/pages/Checkout.jsx
import { useState } from "react";

export default function Checkout() {
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">Checkout Page</h1>
      {submitted ? (
        <div className="bg-green-100 text-green-800 p-4 rounded mb-4">
          <h2 className="font-bold mb-2">Order Placed!</h2>
          <p>Thank you for your purchase. Your order will be delivered to:</p>
          <p className="mt-2 font-semibold">{address}</p>
          <p className="mt-2">
            Payment Method: <span className="font-semibold">{payment}</span>
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-6 rounded shadow"
        >
          <div>
            <label className="block font-medium mb-1">Delivery Address</label>
            <textarea
              className="w-full border rounded p-2"
              rows={3}
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your delivery address"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Payment Method</label>
            <select
              className="w-full border rounded p-2"
              required
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
            >
              <option value="">Select a payment option</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
              <option value="UPI">UPI</option>
              <option value="Net Banking">Net Banking</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold"
          >
            Place Order
          </button>
        </form>
      )}
    </div>
  );
}
