
import { fetchTerminatedAgents } from "@/app/lib/data";
import AgentPayout from "@/app/ui/reserve-payouts/agent-payout"

export default async function TerminatedAgents() {
    const terminatedAgents = await fetchTerminatedAgents();

    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-6">Reserve Payout Management</h2>
                {terminatedAgents.length === 0 ?
                    <div className="text-center py-12 bg-gray-50 rounded-lg">
                      <p className="text-gray-600 text-lg">No terminated agents with reserve balances</p>
                    </div>
                :
                  <div className="space-y-4">
                    {terminatedAgents?.map(agent => (
                      <div key={agent.id} className="border rounded-lg p-6 bg-white shadow-sm">
                        <AgentPayout agent = {agent}/>
                      </div>
                    ))}
                  </div>
                }
            </div>
          </div>
    );
}