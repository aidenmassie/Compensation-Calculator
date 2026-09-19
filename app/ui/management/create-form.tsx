'use client';

import Link from 'next/link';
import { createAgent, CreateState } from '@/app/lib/actions/agents';
import { useActionState } from 'react';

const tiers = [
    { name: 'Junior' },
    { name: 'Senior' },
    { name: 'Executive' },
    { name: 'Staff' },
];

export default function Form() {
    const initialState: CreateState = { message: null, errors: {} };
    const [state, formAction] = useActionState(createAgent, initialState);

    return (
        <form action={formAction}>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
                    <h3 className="text-xl font-bold mb-4">Create Agent</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Agent ID</label>
                            <input
                                id='agent_id'
                                name='agent_id'
                                type='text'
                                className='w-full border rounded px-3 py-2'
                                placeholder='e.g., A8709004'
                                aria-describedby='agent_id-error'
                            />
                        </div>
                        <div id="agent_id-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.agent_id 
                                &&
                                state.errors.agent_id.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                className="w-full border rounded px-3 py-2"
                                placeholder="e.g., Jeffrey Stewart"
                                aria-describedby="name-error"
                            />
                        </div>
                        <div id="name-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.name &&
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
                                className="w-full border rounded px-3 py-2"
                                id="tier"
                                name="tier"
                                aria-describedby="tier-error"
                            >
                                {tiers.map((tier, idx) => (
                                    <option key={idx} value={tier.name}>
                                        {tier.name}
                                    </option>
                                ))}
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
                    </div>
                    <div id="agent-error" aria-live="polite" aria-atomic="true">
                        {state.message &&
                            <p className="mt-2 text-sm text-red-500" key={state.message}>
                                {state.message}
                            </p>
                        }
                    </div>
                    <div className="flex gap-3 mt-6">
                        <button
                            type='submit'
                            className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                        >
                            Add Agent
                        </button>
                        <Link
                            href='/compensation-calculator/management'
                            className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                        >Cancel</Link>
                    </div>
                </div>
            </div>
        </form>
    )
}