import DataManagement from "@/app/ui/management/data-management";
import AgentManagement from "@/app/ui/management/agent-management";
import ReportManagement from "@/app/ui/management/report-management";

import { fetchActiveAgents, fetchPayPeriods, fetchTransactions } from "@/app/lib/data";

// Returns a page providing management options for report and agent data.
export default async function Page() {
  const agents = await fetchActiveAgents()
  const payPeriods = await fetchPayPeriods()
  const transactions = await fetchTransactions()

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className='bg-[#1c2e4c] rounded-lg shadow p-6'>
        <h2 className="text-3xl font-bold text-gray-800">Management</h2>
        <ReportManagement payPeriods={payPeriods}/>
        <AgentManagement agents={agents} transactions={transactions}/>
        <DataManagement agents={agents} payPeriods={payPeriods} transactions={transactions}/>
      </div>
    </div>
  )
}