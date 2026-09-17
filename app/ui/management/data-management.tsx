
import postgres from "postgres";
import { Agents, PayPeriods, Transactions } from "@/app/lib/definitions";

export default function DataManagement(
  {
    agents,
    payPeriods,
    transactions,
  }
  :
  {
    agents: postgres.RowList<Agents[]>
    payPeriods: postgres.RowList<PayPeriods[]>
    transactions: postgres.RowList<Transactions[]>
  }
) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">Data Management</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">💾 Saved Data</h3>
          <p className="text-sm text-blue-700 mb-3">
            <strong>{agents.length}</strong> agents<br />
            <strong>{transactions.length}</strong> transactions<br />
            <strong>{payPeriods.length}</strong> pay periods
          </p>
          <p className="text-xs text-blue-600">Data is automatically saved to your browser</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h3 className="font-semibold text-purple-900 mb-2">📅 Pay Periods</h3>
          <p className="text-sm text-purple-700 mb-3">Delete and regenerate pay periods with correct dates</p>
          {/* <button
                        onClick={}
                        className="w-full bg-purple-600 text-white px-3 py-2 rounded text-sm hover:bg-purple-700"
                      >
                        Delete Pay Periods
                      </button> */}
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="font-semibold text-red-900 mb-2">🗑️ Clear All</h3>
          <p className="text-sm text-red-700 mb-3">Permanently delete all data</p>
          {/* <button
                        onClick={}
                        className="w-full bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700"
                      >
                        Clear All Data
                      </button> */}
        </div>
      </div>
    </div>
  );
}