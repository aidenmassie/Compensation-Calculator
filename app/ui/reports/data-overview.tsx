// A component that displays data related to pay periods.

import { getAgentRate, getSummedProperty } from '@/app/lib/utils';

import { Agents, PayPeriods, Transactions } from '@/app/lib/definitions';

import postgres from 'postgres';

export default function DataOverview(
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
    }
) {

    var commissions = 0

    for (let index = 0; index < transactions.length; index++) {
        commissions += (transactions[index].earned_amount * getAgentRate(agents.filter(
            agent => agent.agent_id == transactions[index].agent_id)[0]))
    }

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
                    <div className="text-2xl font-bold">
                        {`$${commissions.toLocaleString(
                            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    </div>
                </div>
            </div>
        </div>
  );
}