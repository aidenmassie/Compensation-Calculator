'use client'

import { Agents, PayPeriods } from '@/app/lib/definitions';
import postgres from 'postgres';

import { formatDateToLocal } from '@/app/lib/utils';

import { useState } from 'react';

const reportTypes = [
  {type: 'pay_period', name: 'Pay Period'},
  {type: 'monthly', name: 'Monthly'},
  {type: 'quarterly', name: 'Quarterly'},
  {type: 'annual', name: 'Annual'},
  {type: 'custom', name: 'Custom'}
]

export default function GenerateReport({agents, payPeriods} : {agents: postgres.RowList<Agents[]>, payPeriods: postgres.RowList<PayPeriods[]>}) {
    const [reportType, setReportType] = useState<string>('pay_period');
  
    const [selectedPayPeriods, setSelectedPayPeriods] = useState<Array<string>>([]);

    const [agent, setAgent] = useState<string>('');

    const [quarter, setQuarter] = useState<string>('1');
    const [month, setMonth] = useState<string>('1');
    const [year, setYear] = useState<string>('2026');

    const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);

    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-6">Generate Reports</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Select Agent</label>
                  <select
                    onChange={(e) => setAgent(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option key={null} value="all">All Agents</option>

                    {agents?.map(agent => (
                      <option key={agent.id} value={agent.id}>{agent.name} ({agent.id})</option>
                    ))}
                  </select>
                </div>

                {/* Report Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Report Type</label>
                  <select
                    onChange={(e) => setReportType(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  >
                    {reportTypes?.map(reportType => (
                      <option key={reportType.type} value={reportType.type}>{reportType.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dynamic filters based on report type */}
              <div className="mt-6">
                {reportType === 'pay_period' && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Select Pay Period(s)</label>
                    <div className="border rounded p-3 max-h-60 overflow-y-auto">
                      {payPeriods.map(pay_period => (
                        <label key={pay_period.id} className="flex items-center p-2 hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            onChange={(e) => {
                              const selected = e.target.checked
                                ? [...selectedPayPeriods, pay_period.id]
                                : selectedPayPeriods.filter(id => id !== pay_period.id);
                              setSelectedPayPeriods(selected);
                            }}
                            className="mr-3"
                          />
                          <span>{pay_period.label} - Pay Date: {formatDateToLocal(pay_period.payDate.toISOString())}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {reportType === 'monthly' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Month</label>
                      <select
                        onChange={(e) => setMonth(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                      >
                        <option value="">Select Month</option>
                        {[...Array(12)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {new Date(2026, i, 1).toLocaleDateString('en-US', { month: 'long' })}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Year</label>
                      <select
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                      >
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                      </select>
                    </div>
                  </div>
                )}

                {reportType === 'quarterly' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Quarter</label>
                      <select
                        onChange={(e) => setQuarter(e.target.value)}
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
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                      >
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                      </select>
                    </div>
                  </div>
                )}

                {reportType === 'annual' && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Year</label>
                    <select
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full border rounded px-3 py-2"
                    >
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                      <option value="2028">2028</option>
                    </select>
                  </div>
                )}

                {reportType === 'custom' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Start Date</label>
                      <input
                        type="date"
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">End Date</label>
                      <input
                        type="date"
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <button
                //   onClick={() => {
                    // // Validate inputs based on report type
                    // if (reportFilters.reportType === 'pay-period' && reportFilters.selectedPayPeriods.length === 0) {
                    //   alert('Please select at least one pay period.');
                    //   return;
                    // }
                    // if (reportFilters.reportType === 'monthly' && !reportFilters.month) {
                    //   alert('Please select a month.');
                    //   return;
                    // }
                    // if (reportFilters.reportType === 'quarterly' && !reportFilters.quarter) {
                    //   alert('Please select a quarter.');
                    //   return;
                    // }
                    // if (reportFilters.reportType === 'custom' && (!reportFilters.startDate || !reportFilters.endDate)) {
                    //   alert('Please select both start and end dates.');
                    //   return;
                    // }

                    // const reportData = generateReport();
                    // if (reportData) {
                    //   // Show the report
                    //   setSelectedAgentForReport({ reportData, filters: reportFilters });
                    // }
                //   }}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold"
                >
                  Generate Report
                </button>
              </div>
            </div>
        </div>
    )
}