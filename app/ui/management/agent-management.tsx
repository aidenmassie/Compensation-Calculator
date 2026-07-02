import Link from 'next/link';
import { fetchActiveAgents } from "@/app/lib/data"; 

export default async function AgentManagement() {
    const agents = await fetchActiveAgents();
    return (
        <>
        <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left">Agent ID</th>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Tier</th>
                      <th className="px-4 py-3 text-left">YTD PC</th>
                      <th className="px-4 py-3 text-left">QTD PC</th>
                      <th className="px-4 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agents?.map(agent => (
                      <tr key={agent.id} className="border-t">
                        <td className="px-4 py-3">{agent.id}</td>
                        <td className="px-4 py-3">{agent.name}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            agent.tier === 'Executive' ? 'bg-amber-100 text-amber-800' :
                            agent.tier === 'Senior' ? 'bg-purple-100 text-purple-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {agent.tier}
                          </span>
                        </td>
                        <td className="px-4 py-3">{agent.ytdPC.toLocaleString()}</td>
                        <td className="px-4 py-3">{agent.qtdPC.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Link
                              href={`/compensation/management/${agent.id}/edit/`}
                              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                            >
                              <span className="">Edit</span>
                            </Link>
                            <Link
                              href={`/compensation/management/${agent.id}/view/`}
                              className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-700"
                            >
                              <span className="">View Report</span>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
        </>
    );
}