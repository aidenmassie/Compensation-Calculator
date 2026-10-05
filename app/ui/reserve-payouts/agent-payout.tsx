'use client'

import { ReserveBalancesTable } from '@/app/lib/definitions';
import { getFirstPayoutDate, getSecondPayoutDate, getDaysUntilDate } from "@/app/lib/utils";
import { PayoutAgent } from '../buttons';
import { useActionState } from 'react'

import postgres from 'postgres';

export default function AgentPayout(
  {
    reserveBalance
  }
    :
    {
      reserveBalance: ReserveBalancesTable
    }
) {
  console.log(reserveBalance)
  return (
    <div>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{reserveBalance.name}</h3>
          <p className="text-gray-600">{`Agent ID: ${reserveBalance.agent_id} • ${reserveBalance.tier}`}</p>
          <p className="text-sm text-gray-500 mt-1">
            {`Terminated: ${reserveBalance.termination_date}`}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-600">Reserve Balance</div>
          <div className="text-2xl font-bold text-purple-600">
            {`$${reserveBalance.balance.toLocaleString(
              undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">

        {/* First Payout (6 months) */}
        <div className={`border-2 rounded-lg p-4 ${
          reserveBalance.first_payout_date != null ? 'bg-green-50 border-green-300' :
            getDaysUntilDate(getFirstPayoutDate(reserveBalance.termination_date)) <= 0 ? 'bg-red-50 border-red-300' :
              getDaysUntilDate(getFirstPayoutDate(reserveBalance.termination_date)) <= 30 ? 'bg-yellow-50 border-yellow-300' :
                'bg-gray-50 border-gray-200'
          }`}>
          <div className="font-semibold mb-2">6-Month Payout (50%)</div>
          <div className="text-2xl font-bold mb-2">
            ${reserveBalance.payout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm mb-3">
            <div>Due Date: {getFirstPayoutDate(reserveBalance.termination_date).toLocaleDateString('en-US')}</div>
            {reserveBalance.first_payout_date == null && (
              <div className={`font-semibold ${getDaysUntilDate(getFirstPayoutDate(reserveBalance.termination_date)) <= 0 ? 'text-red-600' :
                  getDaysUntilDate(getFirstPayoutDate(reserveBalance.termination_date)) <= 30 ? 'text-yellow-700' :
                    'text-gray-600'
                }`}>
                {getDaysUntilDate(getFirstPayoutDate(reserveBalance.termination_date)) <= 0
                  ? `⚠️ Overdue by ${Math.abs(getDaysUntilDate(getFirstPayoutDate(reserveBalance.termination_date)))} days`
                  : `Due in ${getDaysUntilDate(getFirstPayoutDate(reserveBalance.termination_date))} days`
                }
              </div>
            )}
          </div>

          {reserveBalance.first_payout_date != null ? (
            <div className="bg-green-100 border border-green-300 rounded p-3 text-sm">
              <div className="font-semibold text-green-800">✓ Paid</div>
              <div className="text-gray-700">
                Date: {reserveBalance.first_payout_date.toLocaleDateString('en-US')}
              </div>
              <div className="text-gray-700">
                Amount: ${reserveBalance.payout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          ) : (
            <></>
            // <button
            //   onClick={() => {
            //     if (confirm(`Mark 6-month payout as complete for ${agent.name}?\n\nAmount: $${firstPayoutAmount.toFixed(2)}`)) {
            //       const updatedAgents = agents.map(a => {
            //         if (a.id === agent.id) {
            //           return {
            //             ...a,
            //             firstReservePayoutPaid: true,
            //             firstReservePayoutDate: new Date().toISOString().split('T')[0],
            //             firstReservePayoutAmount: firstPayoutAmount
            //           };
            //         }
            //         return a;
            //       });
            //       setAgents(updatedAgents);
            //     }
            //   }}
            //   className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold"
            // >
            //   Mark as Paid
            // </button>
          )}
        </div>
        {/* Second Payout (12 months) */}
        {/* <div className={`border-2 rounded-lg p-4 ${
          reserveBalance.second_payout_date != null 
          ? 'bg-green-50 border-green-300' 
          :
          reserveBalance.first_payout_date == null 
          ? 'bg-gray-100 border-gray-300' 
          :
          getDaysUntilDate(getSecondPayoutDate(reserveBalance.termination_date)) <= 0 
          ? 
          'bg-red-50 border-red-300' 
          :
          getDaysUntilDate(getSecondPayoutDate(reserveBalance.termination_date)) <= 30 
          ? 
          'bg-yellow-50 border-yellow-300' 
          :
          'bg-gray-50 border-gray-200'
          }`}>
          <div className="font-semibold mb-2">12-Month Payout (50%)</div>
          <div className="text-2xl font-bold mb-2">
            ${(reserveBalance.payout).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-sm mb-3">
            <div>Due Date: {getSecondPayoutDate(reserveBalance.termination_date).toString()}</div>
            {reserveBalance.second_payout_date == null && reserveBalance.first_payout_date != null && (
              <div className={`font-semibold ${getDaysUntilDate(getSecondPayoutDate(reserveBalance.termination_date)) <= 0 ? 'text-red-600' :
                  getDaysUntilDate(getSecondPayoutDate(reserveBalance.termination_date)) <= 30 ? 'text-yellow-700' :
                    'text-gray-600'
                }`}>
                {getDaysUntilDate(getSecondPayoutDate(reserveBalance.termination_date)) <= 0
                  ? `⚠️ Overdue by ${Math.abs(getDaysUntilDate(getSecondPayoutDate(reserveBalance.termination_date)))} days`
                  : `Due in ${getDaysUntilDate(getSecondPayoutDate(reserveBalance.termination_date))} days`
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