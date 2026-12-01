'use client'

import ReportPDF from '../report-file/report';
import { useState } from 'react';

import { getQuarter } from '@/app/lib/utils';
import { Agents, BonusQualifers, PayPeriods, ReserveBalancesTable, Transactions } from '@/app/lib/definitions';

import postgres from 'postgres';

// Credit to thomasbabuj for the following importation method for PDFDownloadLink: https://stackoverflow.com/a/78064865
import dynamic from "next/dynamic";

const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then((mod) => mod.PDFDownloadLink),
  {
    ssr: false,
    loading: () => <p>Loading...</p>,
  },
);
// const ReportPDF = dynamic(
//   () => import('../report-file/report'),
//   {
//     ssr: false,
//   },
// );

export const report_filters = {
  agent_id: 'all',
  type: 'pay_period',
  pay_period: '',
  all_agents: true,
}

export default function GenerateReport(
  {
    agents,
    payPeriods,
    transactions,
    bonusQualifiers,
    reserveBalances
  }
    :
    {
      agents: postgres.RowList<Agents[]>,
      payPeriods: postgres.RowList<PayPeriods[]>,
      transactions: postgres.RowList<Transactions[]>,
      bonusQualifiers: postgres.RowList<BonusQualifers[]>,
      reserveBalances: postgres.RowList<ReserveBalancesTable[]>
    }
) {

  const [reportFilters, setReportFilters] = useState(report_filters);
  const [reportName, setReportName] = useState({
    header: 'plantinum', 
    agent: '_all', 
    date: ''
  })
  const [payPeriodDisplay, setPayPeriodDisplay] = useState('quarter')

  const quarter = getQuarter(new Date())

  // Credit to Gal for the sorting method for dates: https://stackoverflow.com/a/18246278
  const sortedPayPeriods = payPeriods.sort((a ,b) => a.pay_date.getTime() - b.pay_date.getTime())

  return (
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
      <h2 className="text-2xl text-white font-bold">Report Generation</h2>

      <div className="bg-[#faf3ea] rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Select Agent</label>
          <select
            onChange={(e) => {
              setReportFilters({ 
                ...reportFilters, 
                agent_id: e.target.value,
                all_agents: e.target.value == 'all' ? true : false
              })

              const firstName = e.target.value == 'all' ? '_all' : '_' + agents?.filter(agent => 
                agent.agent_id == e.target.value)[0].name.split(" ")[0].toLowerCase()
              setReportName({ 
                ...reportName, 
                agent: firstName
              })
            }}
            className="w-full border rounded px-3 py-2"
          >
            <option key={null} value='all'>All Agents</option>
            {agents?.map((agent, idx) => (
              <option key={idx} value={agent.agent_id}>{agent.name} ({agent.agent_id})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Report Type</label>
          <select
            onChange={(e) => setReportFilters({ ...reportFilters, type: e.target.value })}
            disabled
            className="w-full border rounded px-3 py-2"
          >
            <option key={null} value={'pay_period'}>{'Pay Period'}</option>
          </select>
        </div>

        <div className="mt-6">
          {reportFilters.type === 'pay_period' && (
            <div>
              <label className="block text-sm font-semibold mb-2">Select Pay Period</label>
              <div>
                <label>
                  <input
                    onChange={(e) => setPayPeriodDisplay(e.target.value)}
                    type='radio'
                    value='quarter'
                    name='pay-period-display'
                    checked={payPeriodDisplay === 'quarter'} 
                  /> Current Quarter Only
                </label>
                <label>
                  <input
                    onChange={(e) => setPayPeriodDisplay(e.target.value)}
                    type='radio'
                    value='all'
                    name='pay-period-display'
                    checked={payPeriodDisplay === 'all'} 
                  /> All
                </label>
              </div>
              <select
                onChange={(e) => { 
                  setReportFilters({ ...reportFilters, pay_period: e.target.value })

                  const startDate = e.target.value == '' ? '' : payPeriods?.filter(pay_period => 
                    pay_period.id == e.target.value)[0].start_date.toISOString().split('T')[0]
                  const endDate = e.target.value == '' ? '' : payPeriods?.filter(pay_period => 
                    pay_period.id == e.target.value)[0].end_date.toISOString().split('T')[0]
                  const date = startDate + endDate !== '' ? '_' + startDate + '_to_' + endDate : ''
                  setReportName({ 
                    ...reportName, 
                    date: date
                  })
                }}
                className="w-full border rounded px-3 py-2"
              >
                <option key={null} value=''>Select a Pay Period</option>
                {(payPeriodDisplay == 'all' ? sortedPayPeriods : sortedPayPeriods.filter(pay_period => 
                  getQuarter(pay_period.pay_date) == quarter))?.map((pay_period, idx) => (
                    <option key={idx} value={pay_period.id}>{pay_period.label} - Pay Date: {pay_period.pay_date.toISOString().split('T')[0]}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="mt-6">
          <PDFDownloadLink
            document={
              <ReportPDF
                agents={agents}
                reportFilters={reportFilters}
                payPeriods={payPeriods}
                transactions={transactions}
                bonusQualifiers={bonusQualifiers}
                reserveBalances={reserveBalances}
              />
            }
            fileName={`${reportName.header + reportName.agent + reportName.date }.pdf`}
            onClick={() => {
              // Validate inputs based on report type
              if (reportFilters.type === 'pay_period' && reportFilters.pay_period === '') {
                alert('Please select a pay period.');
                return;
              }
            }}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold"
          >
            Generate Report
          </PDFDownloadLink>
        </div>
      </div>
    </div>
  )
}