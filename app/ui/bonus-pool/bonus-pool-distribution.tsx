import Link from 'next/link';
import { createBonusDistribution } from '@/app/lib/utils';
import postgres from 'postgres';
import { Agents, BonusQualifers, Transactions } from '@/app/lib/definitions';

export default function BonusPoolDistribution(
    { 
        bonus_qualifier, 
        agents, 
        transactions 
    }
    : 
    { 
        bonus_qualifier : BonusQualifers,
        agents : postgres.RowList<Agents[]>,
        transactions: postgres.RowList<Transactions[]>
    }
    ) {

    const bonus_pool_distribution = createBonusDistribution(agents, transactions, bonus_qualifier.qualifier_pc)

    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">
                        Q{bonus_qualifier.quarter} {bonus_qualifier.year} Bonus Pool Distribution
                    </h2>
                    <Link
                        href={'/compensation-calculator/bonus-pool/'}
                        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                    >
                        Back to Bonus Pool
                    </Link>
                </div>

                {/* Pool Summary */}
                {/* <div className="grid grid-cols-3 gap-6 mb-6">
                    <div className="bg-blue-50 rounded-lg p-6">
                        <div className="text-sm text-gray-600">Total Bonus Pool</div>
                        <div className="text-3xl font-bold text-blue-600">
                            ${reportFilters.bonusDetail.totalPool.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">From all Junior/Senior agents</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-6">
                        <div className="text-sm text-gray-600">Qualifying Agents</div>
                        <div className="text-3xl font-bold text-green-600">
                  0          {reportFilters.bonusDetail.qualifiers.length}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">Met {reportFilters.bonusDetail.threshold?.toLocaleString()} PC threshold</div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-6">
                        <div className="text-sm text-gray-600">Contributing Agents</div>
                        <div className="text-3xl font-bold text-purple-600">
                            {agents.length}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">Total Junior/Senior agents</div>
                    </div>
                </div> */}

                {/* Qualifying Agents Distribution */}
                {/* {reportFilters.bonusDetail.qualifiers.length > 0 ? (
                    <div className="bg-white rounded-lg border p-6 mb-6">
                        <h3 className="text-xl font-bold mb-4">Bonus Distribution (Qualifiers)</h3>
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-2 text-left">Agent</th>
                                    <th className="px-4 py-2 text-right">Quarterly PC</th>
                                    <th className="px-4 py-2 text-right">Contributed</th>
                                    <th className="px-4 py-2 text-right">Share %</th>
                                    <th className="px-4 py-2 text-right">Bonus Payout</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportFilters.bonusDetail.qualifiers.map((q, idx) => (
                                    <tr key={idx} className="border-t">
                                        <td className="px-4 py-3">
                                            <div className="font-semibold">{q.agent.name}</div>
                                            <div className="text-sm text-gray-500">{q.agent.tier}</div>
                                        </td>
                                        <td className="px-4 py-3 text-right font-semibold">{q.pc.toLocaleString()}</td>
                                        <td className="px-4 py-3 text-right">${q.contribution.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                        <td className="px-4 py-3 text-right">{q.percentage.toFixed(2)}%</td>
                                        <td className="px-4 py-3 text-right text-green-600 font-bold">
                                            ${q.payout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg text-center">
                        <p className="text-gray-700 font-semibold">No agents qualified for the bonus pool this quarter.</p>
                        <p className="text-sm text-gray-600 mt-2">The entire pool of ${reportFilters.bonusDetail.totalPool.toFixed(2)} remains undistributed.</p>
                    </div>
                )} */}

                {/* All Contributing Agents */}
                <div className="bg-gray-50 rounded-lg border p-6">
                    <h3 className="text-xl font-bold mb-4">All Contributing Agents</h3>
                    <table className="w-full">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="px-4 py-2 text-left">Agent</th>
                                <th className="px-4 py-2 text-right">Quarterly PC</th>
                                <th className="px-4 py-2 text-right">Contributed</th>
                                <th className="px-4 py-2 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {agents.map((agent, idx) => {
                                const qualified = agent.pc >= bonus_qualifier.qualifier_pc;
                                return (
                                    <tr key={idx} className={`border-t ${qualified ? 'bg-green-50' : ''}`}>
                                        <td className="px-4 py-3">
                                            <div className="font-semibold">{agent.name}</div>
                                            <div className="text-sm text-gray-500">{agent.tier}</div>
                                        </td>
                                        <td className="px-4 py-3 text-right">{agent.production_credit.toLocaleString()}</td>
                                        <td className="px-4 py-3 text-right">${a.contribution.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                        <td className="px-4 py-3 text-center">
                                            {qualified ? (
                                                <span className="px-3 py-1 bg-green-600 text-white rounded-full text-sm">✓ Qualified</span>
                                            ) : (
                                                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Did Not Qualify</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}