import { fetchActiveAgents } from "@/app/lib/data"; 

export default async function DataOverview() {
    const agents = await fetchActiveAgents();
    return (
        <div className="bg-blue-50 rounded-lg shadow p-6">
            <h3 className="text-lg font-bold mb-4">Current Data Overview</h3>
            <div className="grid grid-cols-4 gap-4">
                <div>
                    <div className="text-sm text-gray-600">Total Agents</div>
                    <div className="text-2xl font-bold">{agents.length}</div>
                </div>
                <div>
                    <div className="text-sm text-gray-600">Total Transactions</div>
                    {/* <div className="text-2xl font-bold">{transactions.length}</div> */}
                </div>
                <div>
                    <div className="text-sm text-gray-600">Pay Periods</div>
                    {/* <div className="text-2xl font-bold">{payPeriods.length}</div> */}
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