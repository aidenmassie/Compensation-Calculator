// A component for displaying visual information of payments.

import { PaymentsTable } from '@/app/lib/definitions';
import { UserIcon, ArrowTrendingUpIcon, TrophyIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

import postgres from 'postgres';

export default function GridNotes(
  {
    payments
  }
    :
    {
      payments: postgres.RowList<PaymentsTable[]>
    }
) {
  const year = new Date().getFullYear();
  const month = new Date().getMonth();

  const yearly_payments = payments.filter(payment => payment.date.getFullYear() == year)
  const monthly_payments = yearly_payments.filter(payment => payment.date.getMonth() == month)
  // Credit to Russell Vea for the below line of code: https://stackoverflow.com/a/33512273
  const unique_agents = [...new Set(payments.map(obj => obj.agent_id))];

  const notes = [
    {
      title: 'Yearly Payments', icon: TrophyIcon, value: `$${yearly_payments.reduce((accum, item) =>
        Number(accum) + Number(item.amount), 0).toLocaleString(
          undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    {
      title: 'Monthly Payments', icon: DocumentTextIcon, value: `$${monthly_payments.reduce((accum, item) =>
        Number(accum) + Number(item.amount), 0).toLocaleString(
          undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    },
    { title: 'Total Payments', icon: ArrowTrendingUpIcon, value: `${payments.length}` },
    { title: 'Unique Agents Paid', icon: UserIcon, value: `${unique_agents.length}` },
  ];

  return (
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
      <h2 className="text-2xl text-white font-bold mb-4 flex items-center gap-2">Payment Summary</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {notes.map((note, idx) => {
          return (
            <div key={idx} className="bg-[#faf3ea] rounded-lg shadow-lg p-6 text-black">
              <div className="flex items-center justify-between mb-4">
                <note.icon className="w-10 h-10 opacity-80" />
                <div className="text-right">
                  <p className="text-sm font-semibold opacity-90">{note.title}</p>
                  <p className="text-3xl font-bold">
                    {note.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}