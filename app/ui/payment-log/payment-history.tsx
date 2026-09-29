import { DocumentTextIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { DeletePayment } from '@/app/ui/buttons';
import { PaymentsTable } from '@/app/lib/definitions';
import { CreatePayment } from '@/app/ui/buttons';
import postgres from 'postgres';

export default async function PaymentHistory(  {
    payments,
  }
  :
  {
    payments: postgres.RowList<PaymentsTable[]>,
  }
) {
    return(
        <div className="bg-[#faf3ea] rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold mb-4">Payment History</h3>
                <CreatePayment />
              </div>
              {payments.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <DocumentTextIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">No payments logged yet!</p>
                </div>
              ) 
              :
              (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Agent</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Pay Period</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Amount</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Method</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Notes</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                    {payments?.map((payment,idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-sm">{(payment.date.toString())}</td>
                              <td className="px-4 py-3 text-sm font-semibold">
                                {payment.name}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                {payment.label ? payment.label : 'N/A'}
                              </td>
                              <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                                ${parseFloat((payment.amount).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}))}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold">
                                  {payment.method}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">
                                {payment.notes ? payment.notes : 'N/A'}
                              </td>
                              <td className="px-4 py-3 text-center">
                                <div className="flex gap-2 justify-center">
                                  <Link
                                    href={`/compensation-calculator/payment-log/${payment.id}/edit/`}
                                    className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                                  >
                                    <span className="">Edit</span>
                                  </Link>
                                  
                                  <DeletePayment id={payment.id}/>
                                </div>
                              </td>
                            </tr>
                    ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
    );
}