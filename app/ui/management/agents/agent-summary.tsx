import { Agents } from "@/app/lib/definitions";

export default async function AgentSummary({agent,}: {agent: Agents;}) {
    return (
        <div className="bg-blue-50 rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Summary</h2>
            <div className="grid grid-cols-4 gap-6">
              <div>
                <div className="text-sm text-gray-600">Total GDC</div>
                {/* <div className="text-2xl font-bold">${totalGDC.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div> */}
              </div>
              <div>
                <div className="text-sm text-gray-600">Total PAC</div>
                {/* <div className="text-2xl font-bold">${totalPAC.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div> */}
              </div>
              <div>
                <div className="text-sm text-gray-600">Total PC</div>
                {/* <div className="text-2xl font-bold">{totalPC.toLocaleString()}</div> */}
              </div>
              <div>
                <div className="text-sm text-gray-600">Transactions</div>
                {/* <div className="text-2xl font-bold">{agentTxns.length.toLocaleString()}</div> */}
              </div>
              {agent.tier !== 'Executive' && (
                <>
                  <div>
                    <div className="text-sm text-gray-600">Gross Commission</div>
                    {/* <div className="text-2xl font-bold">${totalGrossComm.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div> */}
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Reserve Withheld</div>
                    {/* <div className="text-2xl font-bold text-amber-600">-${totalReserveWithheld.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div> */}
                  </div>
                </>
              )}
              <div className={agent.tier !== 'Executive' ? 'col-span-2' : ''}>
                <div className="text-sm text-gray-600">Net Commission</div>
                {/* <div className="text-3xl font-bold text-green-600">${totalComm.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div> */}
              </div>
              {agent.tier !== 'Executive' && (
                <div>
                  <div className="text-sm text-gray-600">Reserve Phase</div>
                  {/* <div className="text-xl font-bold text-indigo-600">
                    {getReserveWithholdingPercentage(agent) === 0.10 ? '10% (First 3 months)' : 
                     getReserveWithholdingPercentage(agent) === 0.25 ? '25% (After 3 months)' : 
                     'Fully Funded'}
                  </div> */}
                </div>
              )}
            </div>
        </div>
    )
}