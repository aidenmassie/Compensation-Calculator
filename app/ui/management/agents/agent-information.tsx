import { Agents, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';
import { getQuarter, getWithholdingPercentage, convertNumberToDate } from '@/app/lib/utils';

import postgres from 'postgres';

export default function AgentInformation(
  {
    agent,
    reserveBalance,
    transactions
  }
    :
    {
      agent: Agents,
      reserveBalance: ReserveBalancesTable,
      transactions: postgres.RowList<Transactions[]>
    }
) {

  const year = new Date().getFullYear()
  const quarter = getQuarter(new Date())

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl fonWt-bold mb-4">Agent Information</h2>
      <div className="grid grid-cols-2 gap-4">
        <div><span className="font-semibold">Agent ID:</span> {agent.agent_id}</div>
        <div><span className="font-semibold">Name:</span> {agent.name}</div>
        <div><span className="font-semibold">Tier:</span> {agent.tier}</div>
        <div><span className="font-semibold">YTD PC:</span> {transactions ? transactions.filter(
          transaction =>
            convertNumberToDate(transaction.post_date).getFullYear() == year).reduce(
              (accum, item) =>
                Number(accum) + Number(item.production_credit), 0) : 0}</div>
        <div><span className="font-semibold">QTD PC:</span> {transactions ? transactions.filter(
          transaction =>
            convertNumberToDate(transaction.post_date).getFullYear() == year
            && getQuarter(convertNumberToDate(transaction.post_date)) == quarter).reduce(
              (accum, item) =>
                Number(accum) + Number(item.production_credit), 0) : 0}</div>
        {agent.tier !== 'Executive' && (
          <>
            <div>
              <span className="font-semibold">Reserve Balance:</span>
              <span className="ml-2 text-purple-700 font-bold">
                ${reserveBalance.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              {reserveBalance.balance >= 2500 && <span className="ml-2 text-green-600 font-bold">✓ Fully Funded</span>}
            </div>
            <div>
              <span className="font-semibold">Reserve Phase:</span>
              <span className="ml-2">
                {getWithholdingPercentage(agent, reserveBalance) === 0.10 ? '10%' :
                  getWithholdingPercentage(agent, reserveBalance) === 0.25 ? '25%' :
                    'No Withholding'}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}