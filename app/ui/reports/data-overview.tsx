
import postgres from 'postgres';
import { Agents, PayPeriods, Transactions } from '@/app/lib/definitions';

export default async function DataOverview(
    {
        agents, 
        payPeriods, 
        transactions
    } 
    : 
    {
        agents: postgres.RowList<Agents[]>, 
        payPeriods: postgres.RowList<PayPeriods[]>, 
        transactions: postgres.RowList<Transactions[]>
    }) 
    {

    return (
        <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
            <h2 className="text-2xl text-white font-bold">Current Data Overview</h2>
            <div className="bg-[#faf3ea] rounded-lg p-4 grid grid-cols-4 gap-4">
                <div>
                    <div className="text-sm text-gray-600">Total Agents</div>
                    <div className="text-2xl font-bold">{agents.length}</div>
                </div>
                <div>
                    <div className="text-sm text-gray-600">Total Transactions</div>
                    <div className="text-2xl font-bold">{transactions.length}</div>
                </div>
                <div>
                    <div className="text-sm text-gray-600">Pay Periods</div>
                    <div className="text-2xl font-bold">{payPeriods.length}</div>
                </div>
                <div>
                    <div className="text-sm text-gray-600">Total Commissions</div>
                    {/* <div className="text-2xl font-bold">
                        ${transactions.reduce((s, t) => s + t.commission, 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </div> */}
                </div>
            </div>
        </div>
  );
}