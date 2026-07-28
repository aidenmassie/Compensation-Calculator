'use client'

import { Agents } from '@/app/lib/definitions';
import { getFirstPayoutDate, getSecondPayoutDate, getDaysUntilDate } from "@/app/lib/utils";
import { AgentState } from '@/app/lib/actions';
import { useActionState } from 'react'

export default function AgentPayout({agent,}: {agent: Agents;}) {
    // const initialState: AgentState = { message: null, errors: {} };
    // const firstPayoutAgentWithId = payoutAgent.bind(null, agent.id, 1);
    // const secondPayoutAgentWithId = payoutAgent.bind(null, agent.id, 2);

    // const [payment1, firstPayoutAction] = useActionState(firstPayoutAgentWithId, initialState);
    // const [payment2, secondPayoutAction] = useActionState(secondPayoutAgentWithId, initialState);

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
                        
                          </div>
    )
}