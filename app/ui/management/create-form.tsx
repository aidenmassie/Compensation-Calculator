'use client';

import Link from 'next/link';
import { createAgent, State } from '@/app/lib/actions';
import { useActionState } from 'react';

const tiers = [
    { id: '1', name: 'Junior' },
    { id: '2', name: 'Senior' },
    { id: '3', name: 'Executive' },
    { id: '4', name: 'Staff' },
];

export default function Form() {
    const initialState: State = { message: null, errors: {} };
    const [state, formAction] = useActionState(createAgent, initialState);

    return (
        <form action={formAction}>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
                <h3 className="text-xl font-bold mb-4">Add New Agent</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Agent ID</label>
                        <input
                            id="id"
                            name="id"
                            type="text"
                            className="w-full border rounded px-3 py-2"
                            placeholder="e.g., A8709004"
                            aria-describedby="id-error"
                        />
                    </div>
                    <div id="id-error" aria-live="polite" aria-atomic="true">
                        {state.errors?.id &&
                        state.errors.id.map((error: string) => (
                            <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                            </p>
                        ))}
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
                        {state.errors?.name &&
                        state.errors.name.map((error: string) => (
                            <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                            </p>
                        ))}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Tier</label>
                        <select
                            className="w-full border rounded px-3 py-2"
                            id="tier"
                            name="tier"
                            aria-describedby="tier-error"
                        >
                            {tiers.map((tier) => (
                                <option key={tier.id} value={tier.name}>
                                {tier.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div id="tier-error" aria-live="polite" aria-atomic="true">
                        {state.errors?.tier &&
                        state.errors.tier.map((error: string) => (
                            <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                            </p>
                        ))}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Hire Date</label>
                        <input
                            id="date"
                            name="hireDate"
                            type="date"
                            className="w-full border rounded px-3 py-2"
                            aria-describedby="date-error"
                        />
                    </div>
                    <div id="date-error" aria-live="polite" aria-atomic="true">
                        {state.errors?.hireDate &&
                        state.errors.hireDate.map((error: string) => (
                            <p className="mt-2 text-sm text-red-500" key={error}>
                            {error}
                            </p>
                        ))}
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
                    type="submit"
                    className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                    >
                    Add Agent
                    </button>
                    <Link
                        href="/management"
                        className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                    >Cancel</Link>
                </div>
                </div>
            </div>
        </form>
    )
}