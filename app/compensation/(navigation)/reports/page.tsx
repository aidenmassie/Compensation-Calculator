import { fetchActiveAgents, fetchPayPeriods } from "@/app/lib/data"
import DataOverview from "@/app/ui/reports/data-overview"
import GenerateReport from "@/app/ui/reports/generate-report"

export default async function Page() {
    const agents = await fetchActiveAgents()
    const payPeriods = await fetchPayPeriods()

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Reports</h2>
            <GenerateReport
                agent={agents}
                payPeriods={payPeriods}
            />
            <DataOverview />
        </div>
    )
}