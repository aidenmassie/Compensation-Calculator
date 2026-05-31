import { fetchAgents } from "@/app/lib/data"

export default async function AgentsOverview() {
    const agents = await fetchAgents();

    const juniorAgents = agents.filter(a => a.tier === 'Junior');
    const seniorAgents = agents.filter(a => a.tier === 'Senior');
    const staffAgents = agents.filter(a => a.tier !== 'Senior' && a.tier !== 'Junior');

    const fullyFundedAgents = agents.filter(a => a.reserveBalance >= 2500);
    const buildingAgents = agents.filter(a => a.reserveBalance > 0 && a.reserveBalance < 2500);
    const emptyAgents = agents.filter(a => a.reserveBalance === 0);

    const length = (agents.length > 0 ? agents.length : 1);

    return (
        <>
            <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Agent Tier Distribution</h3>
                </div>
                <div className="space-y-4">
                    <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-purple-700 flex items-center">
                              <span className="w-3 h-3 bg-purple-600 rounded-full mr-2"></span>
                              Senior Agents
                            </span>
                            <span className="text-gray-600 font-bold">{seniorAgents.length} ({((seniorAgents.length/length)*100).toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full transition-all duration-500" style={{ width: `${(seniorAgents.length/length)*100}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-blue-700 flex items-center">
                              <span className="w-3 h-3 bg-blue-600 rounded-full mr-2"></span>
                              Junior Agents
                            </span>
                            <span className="text-gray-600 font-bold">{juniorAgents.length} ({((juniorAgents.length/length)*100).toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full transition-all duration-500" style={{ width: `${(juniorAgents.length/length)*100}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-gray-700 flex items-center">
                              <span className="w-3 h-3 bg-gray-600 rounded-full mr-2"></span>
                              Staff Agents
                            </span>
                            <span className="text-gray-600 font-bold">{staffAgents.length} ({((staffAgents.length/length)*100).toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-4 rounded-full transition-all duration-500" style={{ width: `${(staffAgents.length/length)*100}%` }} />
                          </div>
                        </div>

                        <div id="tier-details" style={{ display: 'none' }} className="mt-6 pt-4 border-t space-y-4">
                          {seniorAgents.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-purple-900 mb-3">Senior Agents ({seniorAgents.length})</h4>
                              <div className="space-y-2">
                                {seniorAgents.map(a => (
                                  <div key={a.id} className="flex justify-between text-sm bg-purple-50 p-3 rounded-lg border border-purple-100">
                                    <span className="font-medium">{a.name}</span>
                                    <span className="text-purple-700 font-semibold">{a.ytdPC.toLocaleString()} PC</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {juniorAgents.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-blue-900 mb-3">Junior Agents ({juniorAgents.length})</h4>
                              <div className="space-y-2">
                                {juniorAgents.map(a => (
                                  <div key={a.id} className="flex justify-between text-sm bg-blue-50 p-3 rounded-lg border border-blue-100">
                                    <span className="font-medium">{a.name}</span>
                                    <span className="text-blue-700 font-semibold">{a.ytdPC.toLocaleString()} PC</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {staffAgents.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-3">Staff Agents ({staffAgents.length})</h4>
                              <div className="space-y-2">
                                {staffAgents.map(a => (
                                  <div key={a.id} className="flex justify-between text-sm bg-gray-50 p-3 rounded-lg border border-gray-100">
                                    <span className="font-medium">{a.name}</span>
                                    <span className="text-gray-700 font-semibold">{a.ytdPC.toLocaleString()} PC</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Reserve Status Overview</h3>
                </div>
                <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-green-700 flex items-center">
                              <span className="w-3 h-3 bg-green-600 rounded-full mr-2"></span>
                              Fully Funded ($2,500+)
                            </span>
                            <span className="text-gray-600 font-bold">{fullyFundedAgents.length} ({((fullyFundedAgents.length/length)*100).toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full transition-all duration-500" style={{ width: `${(fullyFundedAgents.length/length)*100}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-orange-700 flex items-center">
                              <span className="w-3 h-3 bg-orange-600 rounded-full mr-2"></span>
                              Building Reserve
                            </span>
                            <span className="text-gray-600 font-bold">{buildingAgents.length} ({((buildingAgents.length/length)*100).toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full transition-all duration-500" style={{ width: `${(buildingAgents.length/length)*100}%` }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-red-700 flex items-center">
                              <span className="w-3 h-3 bg-red-600 rounded-full mr-2"></span>
                              No Reserve
                            </span>
                            <span className="text-gray-600 font-bold">{emptyAgents.length} ({((emptyAgents.length/length)*100).toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full transition-all duration-500" style={{ width: `${(emptyAgents.length/length)*100}%` }} />
                          </div>
                        </div>
                        
                        {/* Drill-down details */}
                        <div id="reserve-details" style={{ display: 'none' }} className="mt-6 pt-4 border-t space-y-4">
                          {fullyFundedAgents.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-green-900 mb-3">Fully Funded ({fullyFundedAgents.length})</h4>
                              <div className="space-y-2">
                                {fullyFundedAgents.map(a => (
                                  <div key={a.id} className="flex justify-between text-sm bg-green-50 p-3 rounded-lg border border-green-100">
                                    <span className="font-medium">{a.name}</span>
                                    <span className="text-green-700 font-semibold">${(a.reserveBalance || 0).toLocaleString()}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {buildingAgents.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-orange-900 mb-3">Building Reserve ({buildingAgents.length})</h4>
                              <div className="space-y-2">
                                {buildingAgents.map(a => (
                                  <div key={a.id} className="flex justify-between text-sm bg-orange-50 p-3 rounded-lg border border-orange-100">
                                    <span className="font-medium">{a.name}</span>
                                    <span className="text-orange-700 font-semibold">
                                      ${(a.reserveBalance || 0).toLocaleString()} / $2,500 
                                      ({(((a.reserveBalance || 0) / 2500) * 100).toFixed(0)}%)
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {emptyAgents.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-red-900 mb-3">No Reserve ({emptyAgents.length})</h4>
                              <div className="space-y-2">
                                {emptyAgents.map(a => (
                                  <div key={a.id} className="flex justify-between text-sm bg-red-50 p-3 rounded-lg border border-red-100">
                                    <span className="font-medium">{a.name}</span>
                                    <span className="text-red-700 font-semibold">$0</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                </div>
            </div>
        </>
    )
}