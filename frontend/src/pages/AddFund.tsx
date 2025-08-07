import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddFund: React.FC = () => {
  const [form, setForm] = useState({
    storeid: "",
    amount: "",
    utr: "UPI",
    screenshot: null as File | null,
  });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    if (name === "screenshot" && files) {
      setForm({ ...form, screenshot: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("storeid", form.storeid);
    formData.append("amount", form.amount);
    formData.append("utr", form.utr);
    if (form.screenshot) {
      formData.append("paymentScreenshot", form.screenshot);
    }
    try {
      const res = await fetch("/api/fund/addfund", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("Fund request submitted!");
        navigate("/fund-report");
      } else {
        alert(data.message || "Failed to submit fund request");
      }
    } catch (err) {
      alert("Error submitting fund request");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#101e3a]">
      <div className="w-full max-w-sm p-2 sm:p-3 bg-white rounded-xl shadow-lg border border-blue-100 overflow-x-hidden text-black">
        <button
          onClick={() => navigate("/")}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold flex items-center shadow"
        >
          ← Back to Dashboard
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center text-black">
          Add Fund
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
              className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-gray-100 text-black placeholder-black"
              required
              placeholder="Enter amount"
            />
          </div>
          <div>
            <label
              className="block text-base font-semibold mb-2 text-black"
              htmlFor="utr"
            >
              UTR (UPI only)
            </label>
            <input
              type="text"
              id="utr"
              name="utr"
              value={form.utr}
              readOnly
              className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-gray-100 text-black placeholder-black"
              required
            />
          </div>
          <div>
            <label
              className="block text-base font-semibold mb-2 text-black"
              htmlFor="screenshot"
            >
              Upload Screenshot (optional)
            </label>
            <input
              type="file"
              id="screenshot"
              name="screenshot"
              accept="image/*"
              onChange={handleChange}
              className="w-full border border-black rounded px-3 py-2 bg-gray-100 text-black"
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

export default AddFund;
