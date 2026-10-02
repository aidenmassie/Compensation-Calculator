'use client'

// A component for the bonus qualifier create form

import Link from 'next/link';
import { createBonusQualifier, BonusQualifierState } from '@/app/lib/actions/bonus-qualifiers';
import { useActionState } from 'react';

const quarters = [
    { number: '1', text: 'Q1 (January - March)' },
    { number: '2', text: 'Q2 (April - June)' },
    { number: '3', text: 'Q3 (July - September)' },
    { number: '4', text: 'Q4 (October - December)' }
];

export default function CreateForm() {
    const initialState: BonusQualifierState = { message: null, errors: {} };
    const [state, formAction] = useActionState(createBonusQualifier, initialState);

    return (
        <form action={formAction}>
            <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
                <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
                    <h3 className="text-xl font-bold mb-4">Create Bonus Qualifier</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Quarter</label>
                            <select
                                id="quarter"
                                name="quarter"
                                defaultValue={-1}
                                className="w-full border rounded px-3 py-2"
                                aria-describedby="quarter-error"
                            >
                                <option value={-1}>Select Bonus Qualifier</option>
                                {quarters.map((quarter, idx) => (
                                    <option key={idx} value={quarter.number}>
                                        {quarter.text}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div id="quarter-error" aria-live="polite" aria-atomic="true">
                            {state.errors?.quarter &&
                                state.errors.quarter.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Year</label>
                            <input
                                type="number"
                                id="year"
                                name="year"
                                defaultValue={new Date().getFullYear()}
                                className="w-full border rounded px-3 py-2"
                                aria-describedby="year-error"
                            >
                            </input>
                        </div>
                        <div id="year-error" aria-live="polite" aria-atomic="true">
                            {state.errors?.year &&
                                state.errors.year.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">PC Threshold</label>
                            <input
                                type="number"
                                id="qualifier_pc"
                                name="qualifier_pc"
                                defaultValue={20000}
                                className="w-full border rounded px-3 py-2"
                                placeholder="e.g., 20000"
                                aria-describedby="qualifier-pc-error"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Agents must earn at least this much PC in the quarter to qualify for bonus distribution
                            </p>
                        </div>
                        <div id="qualifier-pc-error" aria-live="polite" aria-atomic="true">
                            {state.errors?.qualifier_pc &&
                                state.errors.qualifier_pc.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))}
                        </div>
                    </div>
                    <div id="bonus-qualifier-error" aria-live="polite" aria-atomic="true">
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
                            Set Qualifier
                        </button>
                        <Link
                            href="/compensation-calculator/bonus-pool"
                            className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                        >Cancel</Link>
                    </div>
                </div>
            </div>
        </form>
    )
}