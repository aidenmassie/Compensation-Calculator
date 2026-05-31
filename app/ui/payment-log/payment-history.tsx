import { DocumentTextIcon } from '@heroicons/react/24/outline';
import { fetchPayments } from "@/app/lib/data"; 
import { formatDateToLocal } from "@/app/lib/utils"

export default async function PaymentHistory() {
    const payments = await fetchPayments();
    console.log(payments)
    return(
        <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Payment History</h3>
              {payments.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <DocumentTextIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">No payments logged yet.</p>
                  <p className="text-sm mt-2">Click on "Create Payment" to record your first payment</p>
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
                    {payments?.map(payment => (
                        <tr key={payment.id} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-sm">{formatDateToLocal(payment.paymentDate.toString())}</td>
                              <td className="px-4 py-3 text-sm font-semibold">
                                {payment.agentName}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                {payment.payPeriodLabel ? payment.payPeriodLabel : 'N/A'}
                              </td>
                              <td className="px-4 py-3 text-right text-sm font-bold text-green-600">
                                ${parseFloat((payment.amount).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}))}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold">
                                  {payment.paymentMethod}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">
                                {payment.notes ? payment.notes : 'N/A'}
                              </td>
                              <td className="px-4 py-3 text-center">
                                <div className="flex gap-2 justify-center">
                                  {/* <button
                                    onClick={() => {
                                      setEditingPayment({ ...payment, index: idx });
                                      setNewPayment({
                                        agentId: payment.agentId,
                                        payPeriodId: payment.payPeriodId,
                                        amount: payment.amount,
                                        paymentDate: payment.paymentDate,
                                        paymentMethod: payment.paymentMethod,
                                        notes: payment.notes
                                      });
                                      setShowPaymentModal(true);
                                    }}
                                    className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => {
                                      setConfirmAction({
                                        title: 'Delete Payment Record',
                                        message: `Are you sure you want to delete this payment record for ${agent?.name || payment.agentId} ($${parseFloat(payment.amount).toLocaleString()})?`,
                                        onConfirm: () => {
                                          setPayments(payments.filter((_, i) => i !== idx));
                                        }
                                      });
                                    }}
                                    className="text-red-600 hover:text-red-800 font-semibold text-sm"
                                  >
                                    Delete
                                  </button> */}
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