'use client';

import Link from 'next/link';
import { createPayPeriod, CreateState } from '@/app/lib/actions/pay-periods';
import { useActionState } from 'react';

export default function Form() {
    const initialState: CreateState = { message: null, errors: {} };
    const [state, formAction] = useActionState(createPayPeriod, initialState);

    return (
        <form action={formAction}>
                <div className="bg-[#faf3ea] rounded-lg p-6 max-w-md w-full mx-4">
                    {/* <h3 className="text-xl font-bold mb-4">Create Agent</h3> */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Start Date</label>
                            <input
                                id="start_date"
                                name="start_date"
                                type="date"
                                className="w-full border rounded px-3 py-2"
                                aria-describedby="start_date-error"
                            />
                        </div>
                        <div id="start_date-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.start_date
                                &&
                                state.errors.start_date.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">End Date</label>
                            <input
                                id="end_date"
                                name="end_date"
                                type="date"
                                className="w-full border rounded px-3 py-2"
                                aria-describedby="end_date-error"
                            />
                        </div>
                        <div id="end_date-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.end_date
                                &&
                                state.errors.end_date.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Label (Optional)</label>
                            <input
                                id="label"
                                name="label"
                                type="text"
                                className="w-full border rounded px-3 py-2"
                                placeholder="e.g., Week 1 - January, Pay Period 1"
                                aria-describedby="label-error"
                            />
                            <p className="text-xs text-gray-500 mt-1">If left blank, will use date range as label</p>
                        </div>
                        <div id="label-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.label &&
                                state.errors.label.map((error: string) => (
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
                            Add Pay Period
                        </button>
                        <Link
                            href='/compensation-calculator/management'
                            className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                        >Cancel</Link>
                    </div>
                </div>
        </form>
    )
}