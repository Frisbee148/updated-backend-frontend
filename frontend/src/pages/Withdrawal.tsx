import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Withdrawal: React.FC = () => {
  const [form, setForm] = useState({
    storeid: "",
    amount: "",
    transactionPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/withdrawal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeid: form.storeid,
          amount: form.amount,
          transactionPassword: form.transactionPassword,
          paymentMethod: "UPI", // default for now
          accountDetails: "UPI",
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Withdrawal request submitted!");
        navigate("/withdrawal-report");
      } else {
        alert(data.message || "Failed to submit withdrawal request");
      }
    } catch (err) {
      alert("Error submitting withdrawal request");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#101e3a]">
      <div className="w-full max-w-sm p-2 sm:p-3 bg-white rounded-xl shadow-lg border border-black overflow-x-hidden text-black">
        <button
          onClick={() => navigate("/")}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold flex items-center shadow"
        >
          ← Back to Dashboard
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center text-black">
          Withdrawal Request
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              className="block text-base font-semibold mb-2 text-black"
              htmlFor="storeid"
            >
              User ID
            </label>
            <input
              type="text"
              id="storeid"
              name="storeid"
              value={form.storeid}
              onChange={handleChange}
              className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-gray-100 text-black placeholder-black"
              required
              placeholder="Enter your User ID"
            />
          </div>
          <div>
            <label
              className="block text-base font-semibold mb-2 text-black"
              htmlFor="amount"
            >
              Enter Amount
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-white text-black placeholder-black"
              required
              placeholder="Enter amount"
            />
          </div>
          <div>
            <label
              className="block text-base font-semibold mb-2 text-black"
              htmlFor="transactionPassword"
            >
              Transaction Password
            </label>
            <input
              type="password"
              id="transactionPassword"
              name="transactionPassword"
              value={form.transactionPassword}
              onChange={handleChange}
              className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-white text-black placeholder-black"
              required
              placeholder="Enter transaction password"
            />
          </div>
          <button
            type="submit"
            className="mx-auto block max-w-xs w-32 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 transition shadow text-sm"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Withdrawal;
