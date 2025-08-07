import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const WithdrawalReport: React.FC = () => {
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) {
      setError("User not found. Please login again.");
      setLoading(false);
      return;
    }
    const user = JSON.parse(stored);
    fetch(`/api/withdrawal/history/${user.storeid}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data && data.data.withdrawals) {
          setWithdrawals(data.data.withdrawals);
        } else {
          setError(data.message || "Failed to fetch withdrawal history");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch withdrawal history");
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-blue-100">
      <button
        onClick={() => navigate("/")}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold flex items-center shadow"
      >
        ← Back to Dashboard
      </button>
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
        Withdrawal History
      </h2>
      <div className="overflow-x-auto">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-500 py-8">{error}</div>
        ) : (
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-blue-700 text-white">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8">
                    No withdrawal history found.
                  </td>
                </tr>
              ) : (
                withdrawals.map((w) => (
                  <tr key={w.id}>
                    <td className="px-4 py-2 text-black">{w.id}</td>
                    <td className="px-4 py-2 text-black">₹{w.amount}</td>
                    <td className="px-4 py-2 text-black">
                      {w.requestedAt
                        ? new Date(w.requestedAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-4 py-2 capitalize">
                      <span
                        className={
                          w.status === "accepted"
                            ? "text-green-600 font-semibold"
                            : w.status === "pending"
                            ? "text-orange-500 font-semibold"
                            : w.status === "rejected"
                            ? "text-red-600 font-semibold"
                            : ""
                        }
                      >
                        {w.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default WithdrawalReport;
