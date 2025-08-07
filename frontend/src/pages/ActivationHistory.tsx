import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ActivationHistory: React.FC = () => {
  const [upgrades, setUpgrades] = useState<any[]>([]);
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
    fetch(`/api/upgrade/history/${user.storeid}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.upgrades) {
          setUpgrades(data.data.upgrades);
        } else {
          setError(data.message || "Failed to fetch history");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch history");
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
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Activation History</h2>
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
                <th className="px-4 py-2">Activated By</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {upgrades.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8">No activation history found.</td>
                </tr>
              ) : (
                upgrades.map((upgrade) => (
                  <tr key={upgrade.id}>
                    <td className="px-4 py-2 text-black">{upgrade.id}</td>
                    <td className="px-4 py-2 text-black">{upgrade.activatedBy?.name || '-'}</td>
                    <td className="px-4 py-2 text-black">₹{upgrade.packageAmount}</td>
                    <td className="px-4 py-2 text-black">{upgrade.activationDate ? new Date(upgrade.activationDate).toLocaleDateString() : '-'}</td>
                    <td className="px-4 py-2 capitalize">
                      <span
                        className={
                          upgrade.status === "accepted"
                            ? "text-green-600 font-semibold"
                            : upgrade.status === "pending"
                            ? "text-orange-500 font-semibold"
                            : upgrade.status === "rejected"
                            ? "text-red-600 font-semibold"
                            : ""
                        }
                      >
                        {upgrade.status}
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

export default ActivationHistory;
