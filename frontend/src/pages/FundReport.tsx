import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const FundReport: React.FC = () => {
  const [funds, setFunds] = useState<any[]>([]);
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
    // Use storeid for fund report (matching backend)
    fetch(`/api/fund/report/${user.storeid}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data && data.data.funds) {
          setFunds(data.data.funds);
        } else {
          setError(data.message || "Failed to fetch fund report");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch fund report");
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
        Fund Report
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
                <th className="px-4 py-2">Deposit Type</th>
                {/* Removed UTR, Screenshot, Quantity columns */}
                <th className="px-4 py-2">Apply Date</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {funds.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8">
                    No fund report found.
                  </td>
                </tr>
              ) : (
                funds.map((fund) => (
                  <tr key={fund.id}>
                    <td className="px-4 py-2 text-black">{fund.id}</td>
                    <td className="px-4 py-2 text-black">₹{fund.amount}</td>
                    <td className="px-4 py-2 text-black">
                      {fund.depositType || "UPI"}
                    </td>
                    <td className="px-4 py-2 text-black">
                      {fund.applyDate
                        ? new Date(fund.applyDate).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-4 py-2 capitalize">
                      <span
                        className={
                          fund.status === "accepted"
                            ? "text-green-600 font-semibold"
                            : fund.status === "pending"
                            ? "text-orange-500 font-semibold"
                            : fund.status === "rejected"
                            ? "text-red-600 font-semibold"
                            : "text-black"
                        }
                      >
                        {fund.status}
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

export default FundReport;
