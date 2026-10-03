'use client'

import ReportPDF from '../report-file/report';
import { generateReport } from '@/app/lib/utils';
import { useState } from 'react';
import postgres from 'postgres';
import { Agents, PayPeriods, Transactions } from '@/app/lib/definitions';

// Credit to thomasbabuj for the following importation method for PDFDownloadLInk
import dynamic from "next/dynamic";

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  {
    ssr: false,
    loading: () => <p>Loading...</p>,
  },
);

const report_types = [
  { type: 'pay_period', name: 'Pay Period' },
  { type: 'monthly', name: 'Monthly' },
  { type: 'quarterly', name: 'Quarterly' },
  { type: 'annual', name: 'Annual' },
  { type: 'custom', name: 'Custom' }
]

export const report_filters = {
  agent_id: 'all',
  type: 'pay_period',
  pay_period: '',
  start_date: new Date().getDate().toString(),
  end_date: new Date().getDate().toString(),
  month: new Date().getMonth().toString(),
  // Credit to paxdiablo for the quarter code
  quarter: (Math.floor((new Date().getMonth() + 3) / 3)).toString(),
  year: new Date().getFullYear().toString(),
}

export default function GenerateReport(
  {
    agents,
    payPeriods,
    transactions
  }
    :
    {
      agents: postgres.RowList<Agents[]>,
      payPeriods: postgres.RowList<PayPeriods[]>,
      transactions: postgres.RowList<Transactions[]>
    }
) {

  const [reportFilters, setReportFilters] = useState(report_filters);

  return (
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
      <h2 className="text-2xl text-white font-bold">Report Generation</h2>

      <div className="bg-[#faf3ea] rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Select Agent</label>
          <select
            onChange={(e) => setReportFilters({ ...reportFilters, agent_id: e.target.value })}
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
            {/* {report_types?.map((type, idx) => (
                <option key={idx} value={type.type}>{type.name}</option>
              ))} */}
          </select>
        </div>

        <div className="mt-6">
          {reportFilters.type === 'pay_period' && (
            <div>
              <label className="block text-sm font-semibold mb-2">Select Pay Period</label>
              <select
                onChange={(e) => { setReportFilters({ ...reportFilters, pay_period: e.target.value }) }}
                className="w-full border rounded px-3 py-2"
              >
                <option key={null} value=''>Select a Pay Period</option>
                {payPeriods?.map((pay_period, idx) => (
                  <option key={idx} value={pay_period.id}>{pay_period.label} - Pay Date: {pay_period.pay_date.toLocaleDateString('en-US')}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="mt-6">
          <PDFDownloadLink
            document={
              <ReportPDF
                reportData={generateReport(reportFilters, transactions)}
                agents={agents}
                reportFilters={reportFilters}
                payPeriods={payPeriods}
              />
            }
            fileName="platinum_pay_period_report.pdf"
            onClick={() => {
              console.log(reportFilters)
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