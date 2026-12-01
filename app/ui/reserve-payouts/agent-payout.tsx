// A sub-component of TerminatedAgents that manages the payout logic for a terminated agent.

'use client'


import { getFirstPayoutDate, getSecondPayoutDate, getDaysUntilDate } from '@/app/lib/utils';

import { TerminatedReserveBalancesTable } from '@/app/lib/definitions';
import { PayoutAgent } from '../buttons';

export default function AgentPayout(
  {
    reserveBalance
  }
  :
  {
    reserveBalance: TerminatedReserveBalancesTable
  }
) {

  const termination_date_string = (reserveBalance.termination_date).toISOString().split('T')[0]
  const termination_date_utc = new Date(termination_date_string)

  const payout_types = [
    {
      months: 6,
      payout_date: reserveBalance.first_payout_date,
      due_date: getFirstPayoutDate(termination_date_utc),
      days: getDaysUntilDate(getFirstPayoutDate(termination_date_utc)),
      value: 1
    },
    {
      months: 12,
      payout_date: reserveBalance.second_payout_date,
      due_date: getSecondPayoutDate(termination_date_utc),
      days: getDaysUntilDate(getSecondPayoutDate(termination_date_utc)),
      value: 2
    }
  ]

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        {payout_types?.map((type, idx) => {
          return (
            <div key={idx} className={`border-2 rounded-lg p-4 ${
              // Was this payout already paid?
              type.payout_date != null 
              ? 
              'bg-green-50 border-green-300' 
              :
              // If this is the second payout, was the first payout already paid?
              (idx == 1 && payout_types[0].payout_date == null) 
              ? 
              'bg-gray-100 border-gray-300' 
              :
              // Are we past the due date for this payout?
              type.days <= 0 
              ? 'bg-red-50 border-red-300' 
              :
              // Are we within 30 days of the due date for this payout?
              type.days <= 30 
              ? 
              'bg-yellow-50 border-yellow-300'
              :
              'bg-gray-50 border-gray-200'
            }`}>
              <div className="font-semibold mb-2">{`${type.months}-Month Payout (50%)`}</div>
              <div className="text-2xl font-bold mb-2">
                ${reserveBalance.payout.toLocaleString(
                  undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="text-sm mb-3">
                <div>{`Due Date: ${type.due_date.toISOString().split('T')[0]}`}</div>
                {
                  // If a specific payout wasn't paid, display the days until a payout due date.
                  ((idx == 0 && payout_types[0].payout_date == null) || (idx == 1 && payout_types[1].payout_date == null && payout_types[0].payout_date != null))
                  &&
                  (
                    <div className={`font-semibold ${
                      type.days <= 0 
                      ? 'text-red-600' 
                      :
                      type.days <= 30 
                      ? 
                      'text-yellow-700' 
                      :
                      'text-gray-600'
                    }`}>
                      {
                        type.days < 0
                        ? `Overdue by ${Math.abs(type.days)} days`
                        : `Due in ${type.days} days`
                      }
                    </div>
                  )
                }
              </div>

              {
                idx == 1 && payout_types[0].payout_date == null 
                ? 
                (
                  <div className="bg-gray-200 border border-gray-300 rounded p-3 text-sm text-gray-600">
                    Awaiting completion of 6-month payout
                  </div>
                ) 
                :
                type.payout_date != null 
                ? 
                (
                  <div className="bg-green-100 border border-green-300 rounded p-3 text-sm">
                    <div className="font-semibold text-green-800">✓ Paid</div>
                    <div className="text-gray-700">
                      Date: {type.payout_date.toISOString().split('T')[0]}
                    </div>
                    <div className="text-gray-700">
                      Amount: ${reserveBalance.payout.toLocaleString(
                        undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                ) 
                : 
                (
                  <PayoutAgent id={reserveBalance.agent_id} payout={type.value} />
                )
              }
            </div>
          )
        })}

      </div>
      {
        (
          payout_types[0].payout_date != null && payout_types[1].payout_date) && (
          <div className="flex justify-between items-start mb-4">
            <div className="mt-2 font-semibold text-green-700">
              All payouts complete!
            </div>
          </div>
          )
      }
    </div>
  )
}