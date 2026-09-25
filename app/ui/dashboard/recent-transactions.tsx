import { Transactions } from '@/app/lib/definitions';

import postgres from 'postgres';

export default async function RecentTransactions(
  {
    transactions
  }
  :
  {
    transactions: postgres.RowList<Transactions[]>
  }
) {

    return (
        <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Recent Transactions</h3>
              </div>
              {transactions?.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No transactions yet</p>
                  <p className="text-sm mt-2">Upload weekly reports to see transaction activity</p>
                </div>
              ) : (
                // <div className="overflow-x-auto">
                //   <table className="w-full">
                //     <thead className="bg-gray-50">
                //       <tr>
                //         <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Date</th>
                //         <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Agent</th>
                //         <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Type</th>
                //         <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Product</th>
                //         <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">PAC</th>
                //         <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">PC</th>
                //         <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">Commission</th>
                //       </tr>
                //     </thead>
                //     <tbody className="divide-y">
                //       {transactions.map(transaction => {
                //           const agent = agents.find(a => a.id === t.agentId);
                //           return (
                //             <tr key={t.id} className="hover:bg-gray-50">
                //               <td className="px-4 py-3 text-sm">{formatDate(t.transactionDate)}</td>
                //               <td className="px-4 py-3 text-sm font-semibold">{agent?.name || t.agentId}</td>
                //               <td className="px-4 py-3 text-sm">
                //                 <span className={`px-2 py-1 rounded text-xs font-semibold ${
                //                   t.type === 'chargeback' ? 'bg-red-100 text-red-700' :
                //                   t.role === 'Writing' ? 'bg-green-100 text-green-700' :
                //                   'bg-blue-100 text-blue-700'
                //                 }`}>
                //                   {t.type === 'chargeback' ? 'Chargeback' : t.role}
                //                 </span>
                //               </td>
                //               <td className="px-4 py-3 text-sm text-gray-600">{t.product || 'Life Insurance'}</td>
                //               <td className="px-4 py-3 text-right text-sm">
                //                 ${(t.platinumPAC || t.pac || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                //               </td>
                //               <td className="px-4 py-3 text-right text-sm">{(t.pc || 0).toLocaleString()}</td>
                //               <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                //                 ${(t.commission || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                //               </td>
                //             </tr>
                //           );
                //         })}
                //     </tbody>
                //     <tbody id="all-transactions" style={{ display: 'none' }} className="divide-y">
                //       {transactions
                //         .sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate))
                //         .slice(10, 50)
                //         .map(t => {
                //           const agent = agents.find(a => a.id === t.agentId);
                //           return (
                //             <tr key={t.id} className="hover:bg-gray-50">
                //               <td className="px-4 py-3 text-sm">{formatDate(t.transactionDate)}</td>
                //               <td className="px-4 py-3 text-sm font-semibold">{agent?.name || t.agentId}</td>
                //               <td className="px-4 py-3 text-sm">
                //                 <span className={`px-2 py-1 rounded text-xs font-semibold ${
                //                   t.type === 'chargeback' ? 'bg-red-100 text-red-700' :
                //                   t.role === 'Writing' ? 'bg-green-100 text-green-700' :
                //                   'bg-blue-100 text-blue-700'
                //                 }`}>
                //                   {t.type === 'chargeback' ? 'Chargeback' : t.role}
                //                 </span>
                //               </td>
                //               <td className="px-4 py-3 text-sm text-gray-600">{t.product || 'Life Insurance'}</td>
                //               <td className="px-4 py-3 text-right text-sm">
                //                 ${(t.platinumPAC || t.pac || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                //               </td>
                //               <td className="px-4 py-3 text-right text-sm">{(t.pc || 0).toLocaleString()}</td>
                //               <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                //                 ${(t.commission || 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                //               </td>
                //             </tr>
                //           );
                //         })}
                //     </tbody>
                //   </table>
                // </div>
                <></>
              )}
            </div>
    )
}