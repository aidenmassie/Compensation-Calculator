
import { fetchActiveAgents } from "@/app/lib/data";
import Link from "next/link";

export default async function AgentsList() {
    const agents = await fetchActiveAgents();
    return(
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
    )
}