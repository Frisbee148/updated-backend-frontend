import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PACKAGE_OPTIONS = [
  { label: "Bronze - 1,000", value: 1000 },
  { label: "Silver - 3,000", value: 3000 },
  { label: "Gold - 5,000", value: 5000 },
  { label: "Platinum - 10,000", value: 10000 },
];

const PackageUpgrade: React.FC = () => {
  const [form, setForm] = useState({
    packageAmount: "",
    password: ""
  });
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!user?.storeid) {
      setError("User not found. Please login again.");
      return;
    }
    try {
      const res = await fetch("/api/upgrade/package", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeid: user.storeid,
          password: form.password,
          packageAmount: form.packageAmount
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upgrade failed");
      setSuccess("Package upgraded successfully!");
      setForm({ packageAmount: "", password: "" });
    } catch (err: any) {
      setError(err.message);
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
        <h2 className="text-2xl font-bold mb-6 text-center text-black">Upgrade Your Package</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-base font-semibold mb-2 text-black" htmlFor="userid">User ID</label>
            <input
              type="text"
              id="userid"
              name="userid"
              value={user?.storeid || ''}
              readOnly
              className="w-full border border-black rounded px-3 py-2 bg-gray-100 text-black placeholder-black cursor-not-allowed"
              required
              placeholder="User ID"
            />
          </div>
          <div>
            <label className="block text-base font-semibold mb-2 text-black" htmlFor="packageAmount">Select Package</label>
            <select
              id="packageAmount"
              name="packageAmount"
              value={form.packageAmount}
              onChange={handleChange}
              className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-white text-black"
              required
            >
              <option value="" disabled>Select a package</option>
              {PACKAGE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-base font-semibold mb-2 text-black" htmlFor="password">Transaction Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black bg-white text-black placeholder-black"
              required
              placeholder="Enter transaction password"
            />
          </div>
          {error && <div className="text-red-500 text-center">{error}</div>}
          {success && <div className="text-green-600 text-center">{success}</div>}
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

export default PackageUpgrade;
