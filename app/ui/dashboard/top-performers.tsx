import { Agents, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';
import { getQuarter, convertNumberToDate } from '@/app/lib/utils';

import postgres from 'postgres';

export default async function TopPerformers(
  {
    agents,
    transactions,
    reserve_balances
  }
  :
  {
    agents: postgres.RowList<Agents[]>,
    transactions: postgres.RowList<Transactions[]>
    reserve_balances: postgres.RowList<ReserveBalancesTable[]>
  }
) {
  const year = new Date().getFullYear()
  const quarter = getQuarter(new Date())

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Top Performers (YTD Production)</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Rank</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Agent</th>
                            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Tier</th>
                            <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">YTD PC</th>
                            <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">QTD PC</th>
                            <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">Reserve Balance</th>
                            <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                    {agents?.map((agent, idx) => (
                        <tr key={agent.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm">
                            <span className={`font-bold ${
                              idx === 0 ? 'text-yellow-600 text-lg' : 
                              idx === 1 ? 'text-gray-400 text-lg' : 
                              idx === 2 ? 'text-amber-600 text-lg' : 
                              'text-gray-600'
                            }`}>
                              {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm font-semibold">{agent.name}</td>
                          <td className="px-4 py-3 text-sm">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              agent.tier === 'Senior' ? 'bg-purple-100 text-purple-800' :
                              agent.tier === 'Junior' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {agent.tier}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                            {(transactions.filter(transaction => 
                              transaction.agent_id == agent.agent_id && 
                              convertNumberToDate(transaction.post_date).getFullYear() == year).reduce((accum, item) => 
                                Number(accum) + Number(item.production_credit), 0)).toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-gray-700">
                            {(transactions.filter(transaction => 
                              transaction.agent_id == agent.agent_id && 
                              getQuarter(convertNumberToDate(transaction.post_date)) == quarter).reduce((accum, item) => 
                                Number(accum) + Number(item.production_credit), 0)).toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-right text-sm">
                            ${(reserve_balances.filter(reserve => reserve.agent_id == agent.agent_id).reduce((accum, item) => 
                                Number(accum) + Number(item.balance), 0)).toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-center text-sm">
                            {(reserve_balances.filter(reserve => reserve.agent_id == agent.agent_id).reduce((accum, item) => 
                                Number(accum) + Number(item.balance), 0)) >= 2500 ? (
                              <span className="text-green-600 font-semibold">✓ Funded</span>
                            ) : (
                              <span className="text-orange-600 font-semibold">Building</span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
    )
}