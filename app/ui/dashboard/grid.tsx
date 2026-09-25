import { UserIcon, ArrowTrendingUpIcon, TrophyIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { Agents, BonusQualifers, PayPeriods, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';
import { convertNumberToDate, getQuarter } from '@/app/lib/utils';

import postgres from 'postgres';

export default async function GridNotes(
  {
    agents,
    transactions,
    reserve_balances,
    pay_periods,
    bonus_qualifiers
  }
  :
  {
    agents: postgres.RowList<Agents[]>,
    transactions: postgres.RowList<Transactions[]>,
    reserve_balances: postgres.RowList<ReserveBalancesTable[]>,
    pay_periods: postgres.RowList<PayPeriods[]>,
    bonus_qualifiers: postgres.RowList<BonusQualifers[]>
  }
) {
    const year = new Date().getFullYear()
    const quarter = getQuarter(new Date())

    const notes = [
        { name: 'Total Agents', color: 'blue', icon: UserIcon, data: `${agents.length}`, text: `${agents.length} Active`},
        { name: 'YTD Production', color: 'green', icon: ArrowTrendingUpIcon, data: `${transactions.filter(transaction => 
            convertNumberToDate(transaction.post_date).getFullYear() == year).reduce((accum, item) => 
            Number(accum) + Number(item.earned_amount), 0)}`, text: ''},
        { name: 'QTD Production', color: 'purple', icon: ArrowTrendingUpIcon, data: `${transactions.filter(transaction => 
            getQuarter(convertNumberToDate(transaction.post_date)) == quarter).reduce((accum, item) => 
            Number(accum) + Number(item.earned_amount), 0)}`, text: ''},
        { name: 'Total Comissions', color: 'emerald', icon: TrophyIcon, data:  `${transactions.length}`, text: ''},
        { name: 'Reserve Held', color: 'indigo', icon: DocumentTextIcon, data: `${reserve_balances.reduce((accum, item) => 
            Number(accum) + Number(item.balance), 0)}`, text: ''},
        { name: 'Bonus Pool', color: 'amber', icon: TrophyIcon, data: '', text: ''},
        { name: 'Avg. PC per Agent', color: 'cyan', icon: ArrowTrendingUpIcon, data: '', text: ''},
        { name: 'Total Pay Periods', color: 'teal', icon: DocumentTextIcon, data: `${pay_periods.length}`, text: ''},
        { name: 'Bonus Qualifiers', color: 'pink', icon: TrophyIcon, data: `${bonus_qualifiers.length}`, text: ''}
    ];

    return (
        <>
            {notes.map((note) => {
                return (
                    <div key={note.name} className={`bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white cursor-pointer hover:shadow-xl transition-all transform hover:scale-105`}>
                        <div className="flex items-center justify-between mb-4">
                            <note.icon className="w-12 h-12 opacity-80" />
                            <div className="text-right">
                                <p className="text-sm font-semibold opacity-90">{note.name}</p>
                                <p className="text-4xl font-bold">{note.data}</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-blue-400">
                            <span className="text-sm font-medium">{note.text}</span>
                            <span className="text-xs font-semibold">View All →</span>
                        </div>
                    </div>
                );
            })}
        </>
    );
}