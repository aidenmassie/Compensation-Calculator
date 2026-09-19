'use client'

import Link from 'next/link';
import { createPayment, CreateState } from '@/app/lib/actions/payments';
import { useActionState } from 'react';
import { Agents, PayPeriods } from '@/app/lib/definitions';

const paymentMethods = [
    { name: 'Direct Deposit' },
    { name: 'Check' },
    { name: 'Wire Transfer' },
    { name: 'Cash' },
    { name: 'Other' },
];

export default function Form(
    {
        agents,
        payPeriods
    }
        :
        {
            agents: Agents[],
            payPeriods: PayPeriods[]
        }
) {
    const initialState: CreateState = { message: null, errors: {} };
    const [state, formAction] = useActionState(createPayment, initialState);

    return (
        <form action={formAction}>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-xl p-6 max-w-lg w-full mx-4">
                    <h3 className="text-xl font-bold mb-4">Create Payment</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Agent</label>
                            <select
                                id="agent_id"
                                name="agent_id"
                                className="w-full border rounded px-3 py-2"
                                aria-describedby='agent_id-error'
                            >
                                <option value="">Select Agent</option>
                                {agents.map((agent, idx) => (
                                    <option key={idx} value={agent.id}>
                                        {agent.name} ({agent.id})
                                    </option>
                                ))}
                            </select>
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
                            <label className="block text-sm font-medium mb-1">Pay Period</label>
                            <select
                                id="pay_period_id"
                                name="pay_period_id"
                                className="w-full border rounded px-3 py-2"
                                aria-describedby='pay_period_id-error'
                            >
                                <option value="">Select Pay Period</option>
                                {payPeriods.map((payPeriod, idx) => (
                                    <option key={idx} value={payPeriod.id}>
                                        {payPeriod.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div id="pay_period_id-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.pay_period_id
                                &&
                                state.errors.pay_period_id.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Payment Amount</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2 text-gray-500">$</span>
                                <input
                                    id="amount"
                                    name="amount"
                                    type="number"
                                    step="0.01"
                                    className="w-full border rounded px-3 py-2 pl-7"
                                    placeholder="0.00"
                                    aria-describedby='amount-error'
                                />
                            </div>
                        </div>
                        <div id="amount-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.amount
                                &&
                                state.errors.amount.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Payment Date</label>
                            <input
                                id="date"
                                name="date"
                                type="date"
                                className="w-full border rounded px-3 py-2"
                                aria-describedby="date-error"
                            />
                        </div>
                        <div id="date-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.date
                                &&
                                state.errors.date.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Payment Method</label>
                            <select
                                className="w-full border rounded px-3 py-2"
                                id="method"
                                name="method"
                                aria-describedby="method-error"
                            >
                                {paymentMethods.map((method, idx) => (
                                    <option key={idx} value={method.name}>
                                        {method.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div id="method-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.method
                                &&
                                state.errors.method.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Notes</label>
                            <textarea
                                id="notes"
                                name="notes"
                                className="w-full border rounded px-3 py-2"
                                rows={3}
                                placeholder="Add any relevant notes about this payment."
                                aria-describedby="notes-error"
                            />
                        </div>
                        <div id="notes-error" aria-live="polite" aria-atomic="true">
                            {
                                state.errors?.notes
                                &&
                                state.errors.notes.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                        <button
                            type="submit"
                            className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold"
                        >
                            Add Payment
                        </button>
                        <Link
                            href="/compensation-calculator/payment-log"
                            className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                        >Cancel</Link>
                    </div>
                </div>
            </div>
        </form>
    )
}