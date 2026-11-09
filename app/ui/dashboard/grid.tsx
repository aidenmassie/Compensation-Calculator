import { UserIcon, ArrowTrendingUpIcon, TrophyIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { Agents, BonusQualifers, PayPeriods, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';
import { convertNumberToDate, getQuarter, getSummedProperty } from '@/app/lib/utils';

import postgres from 'postgres';

export default function GridNotes(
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
    const quarter = getQuarter(new Date())
    const quarterlyTransactions = transactions.filter(
        transaction => getQuarter(convertNumberToDate(transaction.post_date)) == quarter);
    const active_agents = agents.filter(
        agent => agent.status == 'Active');

    const notes = [
        { name: 'Active Agents', color: 'blue', icon: UserIcon, data: `${active_agents.length} Agents`, text: ''},
        { name: 'YTD Production', color: 'green', icon: ArrowTrendingUpIcon, data: `$${getSummedProperty(transactions, 'earned_amount').toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, text: ''},
        { name: 'QTD Production', color: 'purple', icon: ArrowTrendingUpIcon, data: `$${getSummedProperty(quarterlyTransactions, 'earned_amount').toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, text: ''},
        { name: 'Total Comissions', color: 'emerald', icon: TrophyIcon, data:  `${transactions.length} Transactions`, text: ''},
        { name: 'Reserve Held', color: 'indigo', icon: DocumentTextIcon, data: `$${getSummedProperty(reserve_balances, 'balance').toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, text: ''},
        // { name: 'Bonus Pool', color: 'amber', icon: TrophyIcon, data: '', text: ''},
        { name: 'Avg. PC per Agent', color: 'cyan', icon: ArrowTrendingUpIcon, data: `${(getSummedProperty(transactions, 'production_credit') / active_agents.length).toLocaleString(
            undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PC`, text: ''},
        // { name: 'Total Pay Periods', color: 'teal', icon: DocumentTextIcon, data: `${pay_periods.length}`, text: ''},
        { name: 'Bonus Qualifiers', color: 'pink', icon: TrophyIcon, data: `${bonus_qualifiers.length} Qualifiers`, text: ''}
    ];

    return (
        <>
            {notes.map((note, idx) => {
                return (
                    <div key={idx} className={`bg-[#faf3ea] rounded-lg p-6 text-black `}>
                        <div className="flex items-center justify-between mb-4">
                            <note.icon className="w-12 h-12 opacity-80" />
                            <div className="text-right">
                                <p className="text-sm font-semibold opacity-90">{note.name}</p>
                                <p className="text-4xl font-bold">{note.data}</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-black">
                            <p className="text-sm font-medium">{note.text}</p>
                            {/* <span className="text-xs font-semibold">View All →</span> */}
                        </div>
                    </div>
                );
            })}
        </>
    );
}