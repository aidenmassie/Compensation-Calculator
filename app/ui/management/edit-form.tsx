'use client';

import { Agents } from '@/app/lib/definitions';
import Link from 'next/link';
import { updateAgent, AgentState } from '@/app/lib/actions';
import { useState, useActionState } from 'react'

export default function Form({agent,}: {agent: Agents;}) {
    const initialState: AgentState = { message: null, errors: {} };
    const updateAgentWithId = updateAgent.bind(null, agent.id);
    const [state, formAction] = useActionState(updateAgentWithId, initialState);

    const [agentTerminated, setAgentTerminated] = useState(false);
    function handleChange(e) {
        setAgentTerminated(e.target.value == 'Terminated' ? true : false);
    }

    return ( <form action={formAction}>
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold mb-4">Edit Agent</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    defaultValue={agent.name}
                    className="w-full border rounded px-3 py-2"
                    placeholder="e.g., Jeffrey Stewart"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tier</label>
                  <select
                    id="tier"
                    name="tier"
                    defaultValue={agent.tier}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="Junior">Junior (60%)</option>
                    <option value="Senior">Senior (70%)</option>
                    <option value="Staff">Staff (30%)</option>
                    <option value="Executive">Executive (95%)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Reserve Balance</label>
                  <input
                    id="reserveBalance"
                    name="reserveBalance"
                    type="number"
                    defaultValue={agent.reserveBalance}
                    className="w-full border rounded px-3 py-2"
                  />
                  <p className="text-xs text-gray-500 mt-1">Current reserve account balance</p>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Hire Date</label>
                      <input
                        id="hireDate"
                        name="hireDate"
                        type="date"
                        defaultValue={agent.hireDate.toISOString().split('T')[0]}
                        className="w-full border rounded px-3 py-2"
                        aria-describedby="date-error"
                    />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select
                    id="status"
                    name="status"
                    defaultValue={agent.status}
                    className="w-full border rounded px-3 py-2"
                    onChange={e => handleChange(e)}
                  >
                    <option value="Active">Active</option>
                    <option value="Terminated">Terminated</option>
                  </select>
                </div>
                { agentTerminated && 
                <div>
                    <label className="block text-sm font-medium mb-1">Termination Date</label>
                      <input
                        id="terminationDate"
                        name="terminationDate"
                        type="date"
                        defaultValue={agent.terminationDate ? agent.terminationDate.toISOString().split('T')[0] : ''}
                        className="w-full border rounded px-3 py-2"
                        aria-describedby="date-error"
                    />
                </div>
                }
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Save Changes
                </button>
                <Link
                    href="/compensation/management"
                    className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </div>
        </form>
    );
}