import DataManagement from "@/app/ui/management/data-management";
import AgentManagement from "@/app/ui/management/agent-management";
import ReportManagement from "@/app/ui/management/report-management";

import { fetchActiveAgents, fetchPayPeriods, fetchActiveReserveBalances, fetchYearlyTransactions } from "@/app/lib/data";

// Returns a page providing management options for report and agent data.
export default async function Page() {
  const year = new Date().getFullYear()

  const agents = await fetchActiveAgents()
  const payPeriods = await fetchPayPeriods()
  const transactions = await fetchYearlyTransactions(year)
  const reserve_balances = await fetchActiveReserveBalances()

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Management</h3>

      <ReportManagement 
        agents={agents}
        payPeriods={payPeriods}
        reserve_balances={reserve_balances} 
      />

      <AgentManagement 
        agents={agents}
        transactions={transactions} 
      />

      {/* <DataManagement agents={agents} payPeriods={payPeriods} transactions={transactions} /> */}
    </div>
  )
}