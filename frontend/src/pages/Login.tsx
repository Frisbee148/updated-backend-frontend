import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [form, setForm] = useState({
    storeid: "",
    password: ""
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
      const res = await fetch("/api/auth/login/storeid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      // Save user info to localStorage
      localStorage.setItem("user", JSON.stringify(data.data.user));
      // Redirect to dashboard
      navigate("/");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a1833] px-2">
      <div className="w-full max-w-md p-3 sm:p-5 mt-6 mb-6 m-2 rounded-2xl border border-blue-400 bg-[#101e3a] shadow-xl relative" style={{boxShadow: '0 0 40px 5px #0ff2, 0 0 0 2px #0ff2'}}>
        <h2 className="text-2xl font-bold text-white text-center mb-6">Login Your Account</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="storeid" className="block text-base font-semibold mb-2 text-white">Store ID</label>
            <input
              type="text"
              id="storeid"
              name="storeid"
              placeholder="Store ID"
              value={form.storeid}
              onChange={handleChange}
              className="w-full px-6 py-3 rounded-full bg-transparent border-2 border-blue-400 text-white text-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-2"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-base font-semibold mb-2 text-white">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              value={form.password}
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
            Submit
          </button>
        </form>
        <div className="mt-4 text-center text-white">
          Forgot Your Password? <span className="text-cyan-400 cursor-pointer">Click Here</span>
        </div>
        <hr className="my-6 border-blue-400 opacity-30" />
        <div className="text-center text-white mb-2">Don't have any account, just Register</div>
        <div className="text-center">
          <span className="text-cyan-400 font-bold cursor-pointer" onClick={() => navigate('/signup')}>Register on Shine World</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
