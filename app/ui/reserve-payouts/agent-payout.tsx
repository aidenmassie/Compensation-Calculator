'use client'

import { Agents } from '@/app/lib/definitions';
import { getFirstPayoutDate, getSecondPayoutDate, getDaysUntilDate } from "@/app/lib/utils";
import { payoutAgent, AgentState } from '@/app/lib/actions';
import { useActionState } from 'react'

export default function AgentPayout({agent,}: {agent: Agents;}) {
    const initialState: AgentState = { message: null, errors: {} };
    const firstPayoutAgentWithId = payoutAgent.bind(null, agent.id, 1);
    const secondPayoutAgentWithId = payoutAgent.bind(null, agent.id, 2);

    const [payment1, firstPayoutAction] = useActionState(firstPayoutAgentWithId, initialState);
    const [payment2, secondPayoutAction] = useActionState(secondPayoutAgentWithId, initialState);

    return(
        <div>
          <div className="flex justify-between items-start mb-4">
              <div>
                  <h3 className="text-xl font-bold">{agent.name}</h3>
                  <p className="text-gray-600">Agent ID: {agent.id} • {agent.tier}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Terminated: {agent.terminationDate?.toString()}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Reserve Balance</div>
                                <div className="text-2xl font-bold text-purple-600">
                                    ${agent.reserveBalance.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                </div>
                            </div>
                </div>
                          
                        <div className="grid grid-cols-2 gap-4">
                            {/* First Payout (6 months) */}
                            <div className={`border-2 rounded-lg p-4 ${
                                agent.firstReservePayoutPaid ? 
                                'bg-green-50 border-green-300' : 
                                getDaysUntilDate(getFirstPayoutDate(agent.terminationDate)) <= 0 ?
                                'bg-red-50 border-red-300' :
                                getDaysUntilDate(getFirstPayoutDate(agent.terminationDate)) <= 30 ?
                                'bg-yellow-50 border-yellow-300' :
                                'bg-gray-50 border-gray-200'
                            }`}>
                                <div className="font-semibold mb-2">6-Month Payout (50%)</div>
                                <div className="text-2xl font-bold mb-2">
                                ${(agent.firstReservePayment).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                </div>
                                <div className="text-sm mb-3">
                                <div>Due Date: {getFirstPayoutDate(agent.terminationDate).toString()}</div>
                                {!agent.firstReservePayoutPaid && (
                                    <div className={`font-semibold ${
                                        getDaysUntilDate(getFirstPayoutDate(agent.terminationDate)) <= 0 ?
                                        'text-red-600' :
                                        getDaysUntilDate(getFirstPayoutDate(agent.terminationDate)) <= 30 ?
                                        'text-yellow-700' :
                                        'text-gray-600'
                                        }`}>
                                        {getDaysUntilDate(getFirstPayoutDate(agent.terminationDate)) <= 0 ?
                                        `⚠️ Overdue by ${Math.abs(getDaysUntilDate(getFirstPayoutDate(agent.terminationDate)))} days` :
                                        `Due in ${getDaysUntilDate(getFirstPayoutDate(agent.terminationDate))} days`
                                        }
                                    </div>
                                )}
                                </div>
                              
                            {agent.firstReservePayoutPaid ? 
                                (
                                <div className="bg-green-100 border border-green-300 rounded p-3 text-sm">
                                    <div className="font-semibold text-green-800">✓ Paid</div>
                                    <div className="text-gray-700">
                                        Date: {agent.firstReservePayoutDate ? agent.firstReservePayoutDate.toString() : 'N/A'}
                                    </div>
                                    <div className="text-gray-700">
                                        Amount: ${(agent.firstReservePayment).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                    </div>
                                </div>
                              ) : (
                                <form action={firstPayoutAction}>
                                  <button
                                    type="submit"
                                    className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold"
                                  >
                                    Mark as Paid
                                  </button>
                                </form>
                              )}
                            </div>
                            
                            {/* Second Payout (12 months) */}
                            <div className={`border-2 rounded-lg p-4 ${
                              agent.secondReservePayoutPaid ? 'bg-green-50 border-green-300' :
                              !agent.firstReservePayoutPaid ? 'bg-gray-100 border-gray-300' :
                              getDaysUntilDate(getSecondPayoutDate(agent.terminationDate)) <= 0 ? 'bg-red-50 border-red-300' :
                              getDaysUntilDate(getSecondPayoutDate(agent.terminationDate)) <= 30 ? 'bg-yellow-50 border-yellow-300' :
                              'bg-gray-50 border-gray-200'
                            }`}>
                              <div className="font-semibold mb-2">12-Month Payout (50%)</div>
                              <div className="text-2xl font-bold mb-2">
                                ${(agent.secondReservePayment).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                              </div>
                              <div className="text-sm mb-3">
                                <div>Due Date: {getSecondPayoutDate(agent.terminationDate).toString()}</div>
                                {!agent.firstReservePayoutPaid && agent.secondReservePayoutPaid && (
                                  <div className={`font-semibold ${
                                    getDaysUntilDate(getSecondPayoutDate(agent.terminationDate)) <= 0 ? 'text-red-600' :
                                    getDaysUntilDate(getSecondPayoutDate(agent.terminationDate)) <= 30 ? 'text-yellow-700' :
                                    'text-gray-600'
                                  }`}>
                                    {getDaysUntilDate(getSecondPayoutDate(agent.terminationDate)) <= 0 
                                      ? `⚠️ Overdue by ${Math.abs(getDaysUntilDate(getSecondPayoutDate(agent.terminationDate)))} days`
                                      : `Due in ${getDaysUntilDate(getSecondPayoutDate(agent.terminationDate))} days`
                                    }
                                  </div>
                                )}
                              </div>
                              
                              {!agent.firstReservePayoutPaid ?
                              (
                                <div className="bg-gray-200 border border-gray-300 rounded p-3 text-sm text-gray-600">
                                  Waiting for 6-month payout to be completed first
                                </div>
                              ) : 
                              agent.secondReservePayoutPaid ? (
                                <div className="bg-green-100 border border-green-300 rounded p-3 text-sm">
                                  <div className="font-semibold text-green-800">✓ Paid</div>
                                  <div className="text-gray-700">
                                    Date: {agent.secondReservePayoutDate?.toString()}
                                  </div>
                                  <div className="text-gray-700">
                                    Amount: ${(agent.secondReservePayment)?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                  </div>
                                  <div className="mt-2 font-semibold text-green-700">
                                    ✓ All reserve payouts complete
                                  </div>
                                </div>
                              ) : (
                                <form action={secondPayoutAction}>
                                  <button
                                    type="submit"
                                    className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold"
                                  >
                                    Mark as Paid
                                  </button>
                                </form>
                              )}
                            </div>
                          </div>
                          </div>
    )
}