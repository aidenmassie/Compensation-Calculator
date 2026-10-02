
import { CreateAgent } from '@/app/ui/buttons';

import postgres from 'postgres';
import { Agents, Transactions } from '@/app/lib/definitions';
import Link from 'next/link';
import { convertNumberToDate, getQuarter } from '@/app/lib/utils';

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
    agents,
    transactions
  }
  :
  {
    agents: postgres.RowList<Agents[]>,
    transactions: postgres.RowList<Transactions[]>
  }
) {

  const year = new Date().getFullYear()
  const quarter = getQuarter(new Date())

  return (
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl text-white font-bold">Agent Management</h2>
        <CreateAgent />
      </div>
      <div className="bg-[#faf3ea] rounded-lg p-4 overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white text-black">
            <tr>
              {attributes?.map((attribute, idx) => (
                <th key={idx} className="px-4 py-3 text-left">{attribute.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {agents?.map((agent,idx) => (
                <tr key={idx} className={`border-t ${idx % 2 == 0 ? 'bg-white' : 'bg-white-200'}`}>
                    <td className="px-4 py-3">{agent.agent_id}</td>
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
                    <td className="px-4 py-3">{`${transactions ? transactions.filter(
                      transaction => 
                        transaction.agent_id == agent.agent_id
                        && convertNumberToDate(transaction.post_date).getFullYear() == year).reduce(
                        (accum, item) => 
                          Number(accum) + Number(item.production_credit), 0) : 0}`}</td>
                    <td className="px-4 py-3">{`${transactions ? transactions.filter(
                      transaction => 
                        transaction.agent_id == agent.agent_id
                        && convertNumberToDate(transaction.post_date).getFullYear() == year
                          && getQuarter(convertNumberToDate(transaction.post_date)) == quarter).reduce(
                          (accum, item) => 
                            Number(accum) + Number(item.production_credit), 0) : 0}`}</td>
                    <td className="px-4 py-3">
                        <div className="flex gap-2">
                            <Link
                                href={`/compensation-calculator/management/agents/${agent.id}/edit/`}
                                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                            >
                                <span className="">Edit</span>
                            </Link>
                            <Link
                                href={`/compensation-calculator/management/agents/${agent.id}/view/`}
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