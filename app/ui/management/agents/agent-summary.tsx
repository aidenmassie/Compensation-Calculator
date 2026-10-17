import { Agents, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';
import { getQuarter, getWithholdingPercentage, convertNumberToDate, calculateCommission, calculateReserve, calculateBonusFunding } from '@/app/lib/utils';

import postgres from 'postgres';

export default async function AgentSummary(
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
    return (
        <div className="bg-blue-50 rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Summary</h2>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <div className="text-sm text-gray-600">Total GDC</div>
                <div className="text-2xl font-bold">${(transactions ? transactions.reduce(
              (accum, item) =>
                Number(accum) + Number(item.gdc), 0) : 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Total PAC</div>
                <div className="text-2xl font-bold">${(transactions ? transactions.reduce(
              (accum, item) =>
                Number(accum) + Number(item.earned_amount), 0) : 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Total PC</div>
                <div className="text-2xl font-bold">{(transactions ? transactions.reduce(
              (accum, item) =>
                Number(accum) + Number(item.production_credit), 0) : 0).toLocaleString(
                  undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Transactions</div>
                <div className="text-2xl font-bold">{transactions.length.toLocaleString(
                  undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              {agent.tier !== 'Executive' && (
                <>
                  <div>
                    <div className="text-sm text-gray-600">Gross Commission</div>
                    <div className="text-2xl font-bold">${(transactions ? transactions.reduce(
              (accum, item) =>
                Number(accum) + calculateCommission(agent,item), 0) : 0).toLocaleString(
                  undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Reserve Withheld</div>
                    <div className="text-2xl font-bold text-amber-600">-${(transactions ? transactions.reduce(
              (accum, item) =>
                Number(accum) + calculateReserve(agent, item, reserveBalance), 0) : 0).toLocaleString(
                  undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                  </div>
                </>
              )}
              <div className={agent.tier !== 'Executive' ? 'col-span-2' : ''}>
                <div className="text-sm text-gray-600">Net Commission</div>
                <div className="text-3xl font-bold text-green-600">${(transactions ? transactions.reduce(
              (accum, item) =>
                Number(accum) + (calculateCommission(agent,item) - calculateReserve(agent, item, reserveBalance) - calculateBonusFunding(agent,item)), 0) : 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              {agent.tier !== 'Executive' && (
                <div>
                  <div className="text-sm text-gray-600">Reserve Phase</div>
                  <div className="text-xl font-bold text-indigo-600">
                    {getWithholdingPercentage(agent, reserveBalance) === 0.10 ? '10%' : 
                     getWithholdingPercentage(agent, reserveBalance) === 0.25 ? '25%' : 
                     'Fully Funded'}
                  </div>
                </div>
              )}
            </div>
        </div>
    )
}