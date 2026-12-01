// A component for displaying the history of payments.

import { PaymentsTable } from '@/app/lib/definitions';
import { CreatePayment, DeletePayment } from '@/app/ui/buttons';

import { DocumentTextIcon } from '@heroicons/react/24/outline';

import Link from 'next/link';
import postgres from 'postgres';

const headers = [
  { name: 'Date' },
  { name: 'Agent' },
  { name: 'Pay Period' },
  { name: 'Amount' },
  { name: 'Method' },
  { name: 'Notes' },
  { name: 'Actions' }
];

export default function PaymentHistory(
  {
    payments
  }
  :
  {
    payments: postgres.RowList<PaymentsTable[]>,
  }
) {

  return (
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl text-white font-bold">Payment History</h2>
        <CreatePayment />
      </div>
      <div className="bg-[#faf3ea] rounded-lg p-4 overflow-x-auto">
        {
          payments.length === 0 
          ? 
          (
            <div className="text-center py-12 text-gray-500">
              <DocumentTextIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No payments logged!</p>
            </div>
          )
          :
          (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {headers?.map((header, idx) => (
                      <th key={idx} className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{header.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {payments?.map((payment, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{`${payment.date.toISOString().split('T')[0]}`}</td>
                      <td className="px-4 py-3 text-sm font-semibold">{`${payment.name}`}</td>
                      <td className="px-4 py-3 text-sm">{`${payment.label || 'N/A'}`}</td>
                      <td className="px-4 py-3 text-sm text-sm font-bold text-green-600">
                        {`$${payment.amount.toLocaleString(
                          undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold">
                          {`${payment.method}`}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{`${payment.notes || 'N/A'}`}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex gap-2 justify-center">
                          <Link
                            href={`/compensation-calculator/payment-log/${payment.id}/edit/`}
                            className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                          >
                            <span className="">Edit</span>
                          </Link>

                          <DeletePayment id={payment.id} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>
    </div>
  );
}