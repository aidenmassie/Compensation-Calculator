
import { ReserveBalancesTable } from "@/app/lib/definitions";
import AgentPayout from "./agent-payout";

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
                <AgentPayout reserveBalance={reserve}/>
              </div>
            ))}
          </div>
        }
      </div>
    </div>
  );
}