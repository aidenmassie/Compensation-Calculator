
import { CreateAgent } from '@/app/ui/buttons';

import postgres from 'postgres';
import { Agents } from '@/app/lib/definitions';
import Link from 'next/link';

const attributes = [
  { name: 'ID'},
  { name: 'Name'},
  { name: 'Tier'},
  { name: 'YTD PC'},
  { name: 'QTD PC'},
  { name: 'Actions'},
];

export default function AgentManagement(
  {
    agents
  }
  :
  {
    agents: postgres.RowList<Agents[]>
  }
) {

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold mb-4">Agent Management</h2>
        <CreateAgent />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {attributes?.map(attribute => (
                <th key={attribute.name} className="px-4 py-3 text-left">{attribute.name}</th>
              ))}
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
                    <td className="px-4 py-3">{0}</td>
                    <td className="px-4 py-3">{0}</td>
                    <td className="px-4 py-3">
                        <div className="flex gap-2">
                            <Link
                                href={`/compensation-calculator/management/${agent.id}/edit/`}
                                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                            >
                                <span className="">Edit</span>
                            </Link>
                            <Link
                                href={`/compensation-calculator/management/${agent.id}/view/`}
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
    </div>
  );
}