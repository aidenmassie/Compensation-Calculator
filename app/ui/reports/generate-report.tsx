
import { Agents, PayPeriods } from '@/app/lib/definitions';

const reportType = [
    'pay_period',
    'monthly',
    'quarterly',
    'custom'
]

export default function GenerateReport({ agents, payPeriods }: { agent: Agents[], payPeriods: PayPeriods[] }) {

    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-6">Generate Reports</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Agent Selection */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Select Agent</label>
                  <select
                    // value={reportFilters.agentId}
                    // onChange={(e) => setReportFilters({ ...reportFilters, agentId: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="all">All Agents</option>
                    {agents?.map(agent => (
                      <option key={agent.id} value={agent.id}>{agent.name} ({agent.id})</option>
                    ))}
                  </select>
                </div>

                {/* Report Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Report Type</label>
                  <select
                    // value={reportFilters.reportType}
                    // onChange={(e) => setReportFilters({ ...reportFilters, reportType: e.target.value })}
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="pay-period">Pay Period</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="annual">Annual</option>
                    <option value="custom">Custom Date Range</option>
                  </select>
                </div>
              </div>

              {/* Dynamic filters based on report type */}
              {/* <div className="mt-6">
                {reportFilters.reportType === 'pay-period' && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Select Pay Period(s)</label>
                    <div className="border rounded p-3 max-h-60 overflow-y-auto">
                      {payPeriods.map(pp => (
                        <label key={pp.id} className="flex items-center p-2 hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={reportFilters.selectedPayPeriods.includes(pp.id)}
                            onChange={(e) => {
                              const selected = e.target.checked
                                ? [...reportFilters.selectedPayPeriods, pp.id]
                                : reportFilters.selectedPayPeriods.filter(id => id !== pp.id);
                              setReportFilters({ ...reportFilters, selectedPayPeriods: selected });
                            }}
                            className="mr-3"
                          />
                          <span>{pp.label} - Pay Date: {formatDate(pp.payDate)}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {reportFilters.reportType === 'monthly' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Month</label>
                      <select
                        value={reportFilters.month}
                        onChange={(e) => setReportFilters({ ...reportFilters, month: e.target.value })}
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
                        value={reportFilters.year}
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

                {reportFilters.reportType === 'quarterly' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Quarter</label>
                      <select
                        value={reportFilters.quarter}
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
                        value={reportFilters.year}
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

                {reportFilters.reportType === 'annual' && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Year</label>
                    <select
                      value={reportFilters.year}
                      onChange={(e) => setReportFilters({ ...reportFilters, year: e.target.value })}
                      className="w-full border rounded px-3 py-2"
                    >
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                      <option value="2028">2028</option>
                    </select>
                  </div>
                )}

                {reportFilters.reportType === 'custom' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Start Date</label>
                      <input
                        type="date"
                        value={reportFilters.startDate}
                        onChange={(e) => setReportFilters({ ...reportFilters, startDate: e.target.value })}
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">End Date</label>
                      <input
                        type="date"
                        value={reportFilters.endDate}
                        onChange={(e) => setReportFilters({ ...reportFilters, endDate: e.target.value })}
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>
                  </div>
                )}
              </div> */}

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