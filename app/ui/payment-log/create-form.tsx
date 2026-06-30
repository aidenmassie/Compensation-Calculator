'use client'

import Link from 'next/link';
import { createPayment, PaymentState } from '@/app/lib/actions';
import { useActionState } from 'react';
import { Agents, PayPeriods } from '@/app/lib/definitions';

const paymentMethods = [
    { id: '1', name: 'Direct Deposit' },
    { id: '2', name: 'Check' },
    { id: '3', name: 'Wire Transfer' },
    { id: '4', name: 'Cash' },
    { id: '5', name: 'Other' },
];

export default function Form({ agents, payPeriods }: { agents: Agents[], payPeriods: PayPeriods[] }) {
    const initialState: PaymentState = { message: null, errors: {} };
    const [state, formAction] = useActionState(createPayment, initialState);

    return (
        <form action={formAction}>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-xl p-6 max-w-lg w-full mx-4">
                <h3 className="text-xl font-bold mb-4">Log Commission Payment</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Agent</label>
                        <select
                            id="agentId"
                            name="agentId"
                            className="w-full border rounded px-3 py-2"
                        >
                            <option value="">Select Agent</option>
                            {agents.map(agent => (
                            <option key={agent.id} value={agent.id}>
                                {agent.name} ({agent.id})
                            </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Pay Period</label>
                        <select
                            id="payPeriodId"
                            name="payPeriodId"
                            className="w-full border rounded px-3 py-2"
                        >
                            <option value="">Select Pay Period</option>
                            {payPeriods.map(payPeriod => (
                            <option key={payPeriod.id} value={payPeriod.id}>
                                {payPeriod.label}
                            </option>
                            ))}
                        </select>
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
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Payment Method</label>
                        <select
                            className="w-full border rounded px-3 py-2"
                            id="paymentMethod"
                            name="paymentMethod"
                            aria-describedby="tier-error"
                        >
                            {paymentMethods.map((paymentMethod) => (
                                <option key={paymentMethod.id} value={paymentMethod.name}>
                                {paymentMethod.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Notes</label>
                        <textarea
                            id="notes"
                            name="notes"
                            className="w-full border rounded px-3 py-2"
                            rows={3}
                            placeholder="Add any relevant notes about this payment."
                        />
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
                        href="/compensation/payment-log"
                        className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                    >Cancel</Link>
                </div>
                </div>
            </div>
        </form>
    )
}