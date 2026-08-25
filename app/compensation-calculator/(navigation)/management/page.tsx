import DataManagement from "@/app/ui/management/data/data-management";
import AgentManagement from "@/app/ui/management/agents/agent-management";
import ReportManagement from "@/app/ui/management/reports/report-management";

import { fetchPayPeriods } from "@/app/lib/data";

// Returns a page providing management options for report and agent data.
export default async function Page() {
  const payPeriods = await fetchPayPeriods()

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Management</h2>
      <ReportManagement payPeriods={payPeriods}/>
      <AgentManagement/>
      <DataManagement/>
    </div>
  )
}