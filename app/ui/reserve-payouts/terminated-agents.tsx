
import { ReserveBalancesTable } from "@/app/lib/definitions";
import postgres from "postgres";

export default function TerminatedAgents(
  {
    reserveBalances
  }
    :
    {
      reserveBalances: postgres.RowList<ReserveBalancesTable[]>
    }
) {

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Reserve Payout Management</h2>
        {reserveBalances.length === 0 ?
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600 text-lg">No terminated agents with reserve balances!</p>
          </div>
          :
          <div className="space-y-4">
            {reserveBalances?.map((reserve, idx) => (
              <div key={idx} className="border rounded-lg p-6 bg-white shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{reserve.name}</h3>
                    <p className="text-gray-600">Agent ID: {reserve.agent_id} • {reserve.tier}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Terminated: {reserve.termination_date.toString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Reserve Balance</div>
                    <div className="text-2xl font-bold text-purple-600">
                      ${reserve.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        }
      </div>
    </div>
  );
}