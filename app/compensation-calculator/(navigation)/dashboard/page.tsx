import GridNotes from "@/app/ui/dashboard/grid"
import TopPerformers from "@/app/ui/dashboard/top-performers"
import AgentsOverview from "@/app/ui/dashboard/agents-overview"
import RecentTransactions from "@/app/ui/dashboard/recent-transactions"

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>

            <div className="grid grid-cols-3 grid-rows-3 gap-6">
                <GridNotes/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AgentsOverview />
            </div>

            <div>
                <TopPerformers />
            </div>

            <div>
                <RecentTransactions />
            </div>
        </div>
    )
}