import React from "react";
import { useNavigate } from "react-router-dom";

const ReferralIncome: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-blue-100">
      <button
        onClick={() => navigate("/")}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold flex items-center shadow"
      >
        ← Back to Dashboard
      </button>
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Referral Income</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Username</th>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Receive From</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>{/* No data available */}</tbody>
        </table>
      </div>
    </div>
  );
};

export default ReferralIncome;
