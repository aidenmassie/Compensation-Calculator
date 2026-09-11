'use client'

import ReportPDF from './report/report';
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

  const [reportFilters, setReportFilters] = useState({
    agent_id: 'all',
    type: 'pay_period',
    payPeriods: new Array,
    start_date: new Date().getDate().toString(),
    end_date: new Date().getDate().toString(),
    month: new Date().getMonth().toString(),
    // Credit to paxdiablo for the quarter code
    quarter: (Math.floor((new Date().getMonth() + 3) / 3)).toString(),
    year: new Date().getFullYear().toString(),
  });

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Generate Reports</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Select Agent</label>
            <select
              onChange={(e) => setReportFilters({ ...reportFilters, agent_id: e.target.value })}
              className="w-full border rounded px-3 py-2"
            >
              <option key={null} value='all'>All Agents</option>
              {agents?.map((agent, idx) => (
                <option key={idx} value={agent.id}>{agent.name} ({agent.id})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Report Type</label>
            <select
              onChange={(e) => setReportFilters({ ...reportFilters, type: e.target.value })}
              className="w-full border rounded px-3 py-2"
            >
              {report_types?.map((type, idx) => (
                <option key={idx} value={type.type}>{type.name}</option>
              ))}
            </select>
          </div>

          <div className="mt-6">
            {reportFilters.type === 'pay_period' && (
              <div>
                <label className="block text-sm font-semibold mb-2">Select Pay Period(s)</label>
                <div className="border rounded p-3 max-h-60 overflow-y-auto">
                  {payPeriods?.map((pay_period, idx) => (
                    <label key={idx} className="flex items-center p-2 hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        onChange={(e) => {
                          const selected = e.target.checked
                            ? [...reportFilters.payPeriods, pay_period.id]
                            : reportFilters.payPeriods.filter(id => id !== pay_period.id);
                          setReportFilters({ ...reportFilters, payPeriods: selected });
                        }
                        }
                        className="mr-3"
                      />
                      <span>{pay_period.label} - Pay Date: {pay_period.pay_date.toDateString()}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {reportFilters.type === 'monthly' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Month</label>
                  <select
                    defaultValue={reportFilters.month}
                    onChange={(e) => setReportFilters({ ...reportFilters, month: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="">Select Month</option>
                    {[...Array(12)].map((_, idx) => (
                      <option key={idx} value={idx}>
                        {new Date(1970, idx).toLocaleDateString('en-US', { month: 'long' })}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Year</label>
                  <select
                    onChange={(e) => setReportFilters({ ...reportFilters, year: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="2026">2026</option>
                    <option value="2027">2027</option>
                    <option value="2028">2028</option>
                  </select>
                </div>
              </div>
            )}

            {reportFilters.type === 'quarterly' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Quarter</label>
                  <select
                    defaultValue={reportFilters.quarter}
                    onChange={(e) => setReportFilters({ ...reportFilters, quarter: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="">Select Quarter</option>
                    <option value="1">Q1 (Jan - Mar)</option>
                    <option value="2">Q2 (Apr - Jun)</option>
                    <option value="3">Q3 (Jul - Sep)</option>
                    <option value="4">Q4 (Oct - Dec)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Year</label>
                  <select
                    defaultValue={reportFilters.year}
                    onChange={(e) => setReportFilters({ ...reportFilters, year: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="2026">2026</option>
                    <option value="2027">2027</option>
                    <option value="2028">2028</option>
                  </select>
                </div>
              </div>
            )}

            {reportFilters.type === 'annual' && (
              <div>
                <label className="block text-sm font-semibold mb-2">Year</label>
                <select
                  defaultValue={reportFilters.year}
                  onChange={(e) => setReportFilters({ ...reportFilters, year: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                </select>
              </div>
            )}

            {reportFilters.type === 'custom' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Start Date</label>
                  <input
                    defaultValue={reportFilters.start_date}
                    type="date"
                    onChange={(e) => setReportFilters({ ...reportFilters, start_date: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">End Date</label>
                  <input
                    defaultValue={reportFilters.end_date}
                    type="date"
                    onChange={(e) => setReportFilters({ ...reportFilters, end_date: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <PDFDownloadLink
              document={
                <ReportPDF
                  reportData={generateReport(reportFilters, transactions, payPeriods)}
                  agents={agents}
                  reportFilters={reportFilters}
                  payPeriods={payPeriods}
                />
              }
              fileName="report.pdf"
              onClick={() => {
                // Validate inputs based on report type
                if (reportFilters.reportType === 'pay_period' && reportFilters.selectedPayPeriods.length === 0) {
                  alert('Please select at least one pay period.');
                  return;
                }
                if (reportFilters.reportType === 'monthly' && !reportFilters.month) {
                  alert('Please select a month.');
                  return;
                }
                if (reportFilters.reportType === 'quarterly' && !reportFilters.quarter) {
                  alert('Please select a quarter.');
                  return;
                }
                if (reportFilters.reportType === 'custom' && (!reportFilters.startDate || !reportFilters.endDate)) {
                  alert('Please select both start and end dates.');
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
    </div>
  )
}