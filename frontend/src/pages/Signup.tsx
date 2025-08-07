import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup: React.FC = () => {
  const [form, setForm] = useState({
    sponsorId: "",
    name: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");
      // Save user info to localStorage
      localStorage.setItem("user", JSON.stringify(data.data.user));
      // Redirect to dashboard
      navigate("/");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a1833]">
      <div className="w-full max-w-md p-2 sm:p-3 m-2 rounded-2xl border border-blue-400 bg-[#101e3a] shadow-xl relative" style={{boxShadow: '0 0 40px 5px #0ff2, 0 0 0 2px #0ff2'}}>
        <h2 className="text-3xl font-bold text-white text-center mb-2">Create Your Account</h2>
        <div className="text-center text-white mb-6">Check the ID of your invitee.</div>
        <form onSubmit={handleSubmit} className="space-y-1">
          <div>
            <label htmlFor="sponsorId" className="block text-base font-semibold mb-2 text-white">Sponsor ID</label>
            <input
              type="text"
              id="sponsorId"
              name="sponsorId"
              placeholder="Sponsor ID"
              value={form.sponsorId}
              onChange={handleChange}
              className="w-full px-3 py-1.5 rounded-full bg-transparent border-2 border-blue-400 text-white text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-1"
              required
            />
          </div>
          <div>
            <label htmlFor="name" className="block text-base font-semibold mb-2 text-white">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-3 py-1.5 rounded-full bg-transparent border-2 border-blue-400 text-white text-base placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-1"
              required
            />
          </div>
          <div>
            <label htmlFor="mobile" className="block text-base font-semibold mb-2 text-white">Mobile Number</label>
            <input
              type="text"
              id="mobile"
              name="mobile"
              placeholder="Mobile Number"
              value={form.mobile}
              onChange={handleChange}
              className="w-full px-6 py-3 rounded-full bg-transparent border-2 border-blue-400 text-white text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-2"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-base font-semibold mb-2 text-white">Create Login Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create Login Password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-6 py-3 rounded-full bg-transparent border-2 border-blue-400 text-white text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-2"
              required
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-base font-semibold mb-2 text-white">Confirm Login Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm Login Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full px-6 py-3 rounded-full bg-transparent border-2 border-blue-400 text-white text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-2"
              required
            />
          </div>
          {error && <div className="text-red-400 text-center">{error}</div>}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-cyan-400 text-white text-lg font-bold hover:bg-cyan-500 transition"
          >
            Register
          </button>
        </form>
        <hr className="my-6 border-blue-400 opacity-30" />
        <div className="text-center text-white mb-2">If you are already with us, just log in</div>
        <div className="text-center">
          <span className="text-cyan-400 font-bold cursor-pointer" onClick={() => navigate('/login')}>Log on to 7X UPSTOX</span>
        </div>
      </div>
    </div>
  );
};

export default Signup;
