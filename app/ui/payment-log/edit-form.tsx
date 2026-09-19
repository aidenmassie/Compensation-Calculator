'use client';

import { Payments } from '@/app/lib/definitions';
import Link from 'next/link';
import { updatePayment, PaymentState } from '@/app/lib/actions';
import { useActionState } from 'react'

export default function Form({payment,}: {payment: Payments;}) {
    const initialState: PaymentState = { message: null, errors: {} };
    const updatePaymentWithId = updatePayment.bind(null, payment.id);
    const [state, formAction] = useActionState(updatePaymentWithId, initialState);

    return (
        <form action={formAction}>
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 max-w-lg w-full mx-4">
              <h3 className="text-xl font-bold mb-4">
                Edit Payment Record
              </h3>
              <div className="space-y-4">

                <div>
                  <label className="block text-sm font-medium mb-1">Payment Amount</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-500">$</span>
                    <input
                        id="amount"
                        name="amount"
                        type="number"
                        step="0.01"
                        defaultValue={payment.amount}
                        className="w-full border rounded px-3 py-2 pl-7"
                        placeholder="0.00"
                    />
                  </div>
                </div>

                    </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Payment Method</label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    defaultValue={payment.paymentMethod}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="Direct Deposit">Direct Deposit</option>
                    <option value="Check">Check</option>
                    <option value="Wire Transfer">Wire Transfer</option>
                    <option value="Cash">Cash</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    defaultValue={payment.notes ? payment.notes : ''}
                    className="w-full border rounded px-3 py-2"
                    rows={3}
                    placeholder="Add any relevant notes about this payment..."
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type='submit'
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold"
                >
                    Save Changes
                </button>
                <Link
                  href="/compensation/payment-log"
                  className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </div>
        </form>
    )
}