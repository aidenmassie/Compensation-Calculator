// A component that displays the reserves of terminated agents.

import AgentPayout from './agent-payout';

import { TerminatedReserveBalancesTable } from '@/app/lib/definitions';

import postgres from 'postgres';

export default function TerminatedAgents(
  {
    reserveBalances
  }
  :
  {
    reserveBalances: postgres.RowList<TerminatedReserveBalancesTable[]>
  }
) {

  return (
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
      <h2 className="text-2xl text-white font-bold">Payout Management</h2>
      {
        reserveBalances.length === 0
        ?
        // Leave a message if no agents are terminated.
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No terminated agents!</p>
        </div>
        :
        <div className="space-y-4">
          {reserveBalances?.map((reserveBalance, idx) => (
            <div key={idx} className="border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{reserveBalance.name}</h3>
                  <p className="text-gray-600">{`Agent ID: ${reserveBalance.agent_id} • ${reserveBalance.tier}`}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {`Terminated: ${(reserveBalance.termination_date).toISOString().split('T')[0]}`}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Reserve Balance</div>
                  <div className="text-2xl font-bold text-purple-600">
                    {`$${reserveBalance.balance.toLocaleString(
                      undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  </div>
                </div>
              </div>

              <AgentPayout reserveBalance={reserveBalance} />
            </div>
          ))}
        </div>
      }
    </div>
  );
}