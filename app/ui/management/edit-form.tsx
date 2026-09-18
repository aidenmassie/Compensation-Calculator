'use client';

import { Agents } from '@/app/lib/definitions';
import Link from 'next/link';
import { updateAgent, UpdateState } from '@/app/lib/actions/agents';
import { useState, useActionState } from 'react'

export default function Form({ agent, }: { agent: Agents; }) {
  const initialState: UpdateState = { message: null, errors: {} };
  const updateAgentWithId = updateAgent.bind(null, agent.id);
  const [state, formAction] = useActionState(updateAgentWithId, initialState);

  const [agentTerminated, setAgentTerminated] = useState(false);

  return (<form action={formAction}>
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
              aria-describedby='name-error'
            />
          </div>
          <div id="name-error" aria-live="polite" aria-atomic="true">
            {
              state.errors?.name
              &&
              state.errors.name.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))
            }
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tier</label>
            <select
              id="tier"
              name="tier"
              defaultValue={agent.tier}
              className="w-full border rounded px-3 py-2"
              aria-describedby='tier-error'
            >
              <option value="Junior">Junior</option>
              <option value="Senior">Senior</option>
              <option value="Staff">Staff</option>
              <option value="Executive">Executive</option>
            </select>
          </div>
          <div id="tier-error" aria-live="polite" aria-atomic="true">
            {
              state.errors?.tier
              &&
              state.errors.tier.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))
            }
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Hire Date</label>
            <input
              id="hire_date"
              name="hire_date"
              type="date"
              defaultValue={agent.hire_date.toISOString().split('T')[0]}
              className="w-full border rounded px-3 py-2"
              aria-describedby="hire_date-error"
            />
          </div>
          <div id="hire_date-error" aria-live="polite" aria-atomic="true">
            {
              state.errors?.hire_date
              &&
              state.errors.hire_date.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))
            }
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              id="status"
              name="status"
              defaultValue={agent.status}
              className="w-full border rounded px-3 py-2"
              aria-describedby="status-error"
              onChange={e => setAgentTerminated(e.target.value == 'Terminated' ? true : false)}
            >
              <option value={'Active'}>Active</option>
              <option value={'Terminated'}>Terminated</option>
            </select>
          </div>
          <div id="status-error" aria-live="polite" aria-atomic="true">
            {
              state.errors?.status
              &&
              state.errors.status.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))
            }
          </div>
          {
            agentTerminated
            &&
            <>
            <div>
              <label className="block text-sm font-medium mb-1">Termination Date</label>
              <input
                id="termination_date"
                name="termination_date"
                type="date"
                defaultValue={agent.termination_date ? agent.termination_date.toISOString().split('T')[0] : ''}
                className="w-full border rounded px-3 py-2"
                aria-describedby="termination_date-error"
              />
            </div>
          <div id="termination_date-error" aria-live="polite" aria-atomic="true">
            {
              state.errors?.termination_date
              &&
              state.errors.termination_date.map((error: string) => (
                <p className="mt-2 text-sm text-red-500" key={error}>
                  {error}
                </p>
              ))
            }
          </div>
            </>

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
            href="/compensation-calculator/management"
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