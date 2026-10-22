'use client'

import { ReserveBalancesTable } from '@/app/lib/definitions';
import { getFirstPayoutDate, getSecondPayoutDate, getDaysUntilDate } from "@/app/lib/utils";
import { PayoutAgent } from '../buttons';

export default function AgentPayout(
  {
    reserveBalance
  }
    :
    {
      reserveBalance: ReserveBalancesTable
    }
) {


  const termination_date_string = reserveBalance.termination_date ? reserveBalance.termination_date.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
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

  const first_payout_due_date = getFirstPayoutDate(termination_date_utc)
  const days_until_first_payout = getDaysUntilDate(first_payout_due_date)

  const second_payout_due_date = getSecondPayoutDate(termination_date_utc)
  const days_until_second_payout = getDaysUntilDate(second_payout_due_date)

  return (
    <div>
      {/* <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{reserveBalance.name}</h3>
          <p className="text-gray-600">{`Agent ID: ${reserveBalance.agent_id} • ${reserveBalance.tier}`}</p>
          <p className="text-sm text-gray-500 mt-1">{`Terminated: ${termination_date_utc.toISOString().split('T')[0]}`}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600">Reserve Balance</div>
          <div className="text-2xl font-bold text-purple-600">
            {`$${reserveBalance.balance.toLocaleString(
              undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </div>
        </div>
      </div> */}
      <div className="grid grid-cols-2 gap-4">
        {payout_types?.map((type, idx) => {
          return (
            <div key={idx} className={`border-2 rounded-lg p-4 ${
              type.payout_date != null ? 'bg-green-50 border-green-300' :
              (idx == 1 && payout_types[0].payout_date == null) ? 'bg-gray-100 border-gray-300' :
              type.days <= 0 ? 'bg-red-50 border-red-300' :
                type.days <= 30 ? 'bg-yellow-50 border-yellow-300' :
                  'bg-gray-50 border-gray-200'
              }`}>
              <div className="font-semibold mb-2">{`${type.months}-Month Payout (50%)`}</div>
              <div className="text-2xl font-bold mb-2">
                ${reserveBalance.payout.toLocaleString(
                  undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="text-sm mb-3">
                <div>{`Due Date: ${type.due_date.toISOString().split('T')[0]}`}</div>
                {type.payout_date == null && (
                  <div className={`font-semibold ${type.days <= 0 ? 'text-red-600' :
                    type.days <= 30 ? 'text-yellow-700' :
                      'text-gray-600'
                    }`}>
                    {type.days < 0
                      ? `Overdue by ${Math.abs(type.days)} days`
                      : `Due in ${type.days} days`
                    }
                  </div>
                )}
              </div>

              {type.payout_date != null ? (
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
              ) : (
                <PayoutAgent id={reserveBalance.agent_id} payout={type.value} />
              )}
            </div>
          )
        }
        )
        }

        {/* First Payout (6 months) */}

        {/* <div className={`border-2 rounded-lg p-4 ${
          reserveBalance.first_payout_date != null ? 'bg-green-50 border-green-300' :
            days_until_first_payout <= 0 ? 'bg-red-50 border-red-300' :
              days_until_first_payout <= 30 ? 'bg-yellow-50 border-yellow-300' :
                'bg-gray-50 border-gray-200'
          }`}>
          <div className="font-semibold mb-2">6-Month Payout (50%)</div>
          <div className="text-2xl font-bold mb-2">
            ${reserveBalance.payout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm mb-3">
            <div>{`Due Date: ${first_payout_due_date.toISOString().split('T')[0]}`}</div>
            {reserveBalance.first_payout_date == null && (
              <div className={`font-semibold ${days_until_first_payout <= 0 ? 'text-red-600' :
                  days_until_first_payout <= 30 ? 'text-yellow-700' :
                    'text-gray-600'
                }`}>
                {days_until_first_payout <= 0
                  ? `⚠️ Overdue by ${Math.abs(days_until_first_payout)} days`
                  : `Due in ${days_until_first_payout} days`
                }
              </div>
            )}
          </div>

          {reserveBalance.first_payout_date != null ? (
            <div className="bg-green-100 border border-green-300 rounded p-3 text-sm">
              <div className="font-semibold text-green-800">✓ Paid</div>
              <div className="text-gray-700">
                Date: {reserveBalance.first_payout_date.toISOString().split('T')[0]}
              </div>
              <div className="text-gray-700">
                Amount: ${reserveBalance.payout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          ) : (
            <PayoutAgent id={reserveBalance.agent_id} payout={1} />
          )}
        </div> */}
        {/* Second Payout (12 months) */}
        {/* <div className={`border-2 rounded-lg p-4 ${
          reserveBalance.second_payout_date != null 
          ? 'bg-green-50 border-green-300' 
          :
          reserveBalance.first_payout_date == null 
          ? 'bg-gray-100 border-gray-300' 
          :
          days_until_second_payout <= 0 
          ? 
          'bg-red-50 border-red-300' 
          :
          days_until_second_payout <= 30 
          ? 
          'bg-yellow-50 border-yellow-300' 
          :
          'bg-gray-50 border-gray-200'
          }`}>
          <div className="font-semibold mb-2">12-Month Payout (50%)</div>
          <div className="text-2xl font-bold mb-2">
            ${reserveBalance.payout.toLocaleString(
              undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm mb-3">
            <div>{`Due Date: ${second_payout_due_date.toISOString().split('T')[0]}`}</div>
            {reserveBalance.second_payout_date == null && reserveBalance.first_payout_date != null && (
              <div className={`font-semibold ${days_until_second_payout <= 0 ? 'text-red-600' :
                  days_until_second_payout <= 30 ? 'text-yellow-700' :
                    'text-gray-600'
                }`}>
                {days_until_second_payout <= 0
                  ? `⚠️ Overdue by ${Math.abs(days_until_second_payout)} days`
                  : `Due in ${days_until_second_payout} days`
                }
              </div>
            )}
          </div>

          {reserveBalance.first_payout_date == null ?
            (
              <div className="bg-gray-200 border border-gray-300 rounded p-3 text-sm text-gray-600">
                Waiting for 6-month payout to be completed first
              </div>
            ) :
            reserveBalance.second_payout_date != null ? (
              <div className="bg-green-100 border border-green-300 rounded p-3 text-sm">
                <div className="font-semibold text-green-800">✓ Paid</div>
                <div className="text-gray-700">
                  Date: {reserveBalance.second_payout_date?.toString()}
                </div>
                <div className="text-gray-700">
                  Amount: ${(reserveBalance.payout)?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="mt-2 font-semibold text-green-700">
                  ✓ All reserve payouts complete
                </div>
              </div>
            ) : (
              <PayoutAgent id={reserveBalance.agent_id} payout={2} />
            )}
        </div> */}
      </div>
    </div>
  )
}