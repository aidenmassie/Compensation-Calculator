
const agents = [
        { 
          id: 'A001', 
          name: 'John Smith', 
          tier: 'Junior', 
          reserveBalance: 500,  // Only $500 in reserve - needs more withholding
          ytdPC: 45000, 
          qtdPC: 12000,
          hireDate: '2024-08-01',  // 5 months ago - should be at 25% phase
          status: 'Active',
          terminationDate: null
        },
        { 
          id: 'A002', 
          name: 'Sarah Johnson', 
          tier: 'Senior', 
          reserveBalance: 1200,  // Only $1,200 in reserve - needs more withholding
          ytdPC: 68000, 
          qtdPC: 18000,
          hireDate: '2024-06-01',  // 7 months ago - should be at 25% phase
          status: 'Active',
          terminationDate: null
        }
      ];

export default function AgentManagement() {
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
                    {agents.map(agent => (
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
                            {/* <button
                              onClick={() => handleEditAgent(agent)}
                              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => setSelectedAgentForReport(agent)}
                              className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-700"
                            >
                              View Report
                            </button> */}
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