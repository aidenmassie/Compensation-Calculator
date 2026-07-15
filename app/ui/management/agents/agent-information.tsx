import { Agents } from '@/app/lib/definitions';

export default function AgentInformation({agent,}: {agent: Agents;}) {
    return(
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Agent Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><span className="font-semibold">Agent ID:</span> {agent.id}</div>
              <div><span className="font-semibold">Name:</span> {agent.name}</div>
              <div><span className="font-semibold">Tier:</span> {agent.tier}</div>
              <div><span className="font-semibold">YTD PC:</span> {agent.ytdPC.toLocaleString()}</div>
              <div><span className="font-semibold">QTD PC:</span> {agent.qtdPC.toLocaleString()}</div>
              {agent.tier !== 'Executive' && (
                <>
                  <div>
                    <span className="font-semibold">Reserve Balance:</span> 
                    <span className="ml-2 text-purple-700 font-bold">
                      ${agent.reserveBalance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                    {agent.reserveBalance >= 2500 && <span className="ml-2 text-green-600 font-bold">✓ Fully Funded</span>}
                  </div>
                  <div>
                    <span className="font-semibold">Reserve Phase:</span> 
                    {/* <span className="ml-2">
                      {getReserveWithholdingPercentage(agent) === 0.10 ? '10% (First 3 months)' : 
                       getReserveWithholdingPercentage(agent) === 0.25 ? '25% (After 3 months)' : 
                       'No Withholding'}
                    </span> */}
                  </div>
                </>
              )}
            </div>
          </div>
    )
}