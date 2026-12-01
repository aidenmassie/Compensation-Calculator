'use client';

import { Payments } from '@/app/lib/definitions';

import { updatePayment, UpdateState } from '@/app/lib/actions/payments';

import Link from 'next/link';
import { useActionState } from 'react'

const paymentMethods = [
    { name: 'Direct Deposit' },
    { name: 'Check' },
    { name: 'Wire Transfer' },
    { name: 'Cash' },
    { name: 'Other' },
];

export default function Form(
  {
    payment 
  }
  : 
  { 
    payment: Payments 
  }
) {
  const initialState: UpdateState = { message: null, errors: {} };
  const updatePaymentWithId = updatePayment.bind(null, payment.id);
  const [state, formAction] = useActionState(updatePaymentWithId, initialState);

  return (
    <form action={formAction}>
      <div className="bg-[#faf3ea] rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-xl font-bold mb-4">Edit Agent</h3>
        <div className="space-y-4">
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
                  aria-describedby='amount-error'
                />
              </div>
            </div>
            <div id="agent_id-error" aria-live="polite" aria-atomic="true">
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

          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Payment Method</label>
            <select
              id="method"
              name="method"
              defaultValue={payment.method}
              className="w-full border rounded px-3 py-2"
              aria-describedby='method-error'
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
              defaultValue={payment.notes ? payment.notes : ''}
              className="w-full border rounded px-3 py-2"
              rows={3}
              placeholder="Add any relevant notes about this payment..."
              aria-describedby='notes-error'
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
            type='submit'
            className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold"
          >
            Save Changes
          </button>
          <Link
            href="/compensation-calculator/payment-log"
            className="flex-1 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
          >
            Cancel
          </Link>
        </div>
      </div>
    </form>
  )
}