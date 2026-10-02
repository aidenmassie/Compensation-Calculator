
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
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
        <h2 className="text-2xl text-white font-bold">Payout Management</h2>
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
  );
}