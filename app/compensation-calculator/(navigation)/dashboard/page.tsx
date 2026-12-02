import GridNotes from "@/app/ui/dashboard/grid"
import TopPerformers from "@/app/ui/dashboard/top-performers"
import AgentsOverview from "@/app/ui/dashboard/agents-overview"
import RecentTransactions from "@/app/ui/dashboard/recent-transactions"
import { fetchActiveAgents, fetchPayPeriods, fetchBonusQualifiers, fetchActiveReserveBalances, fetchYearlyTransactions } from "@/app/lib/data"

export default async function Page() {
    const year = new Date().getFullYear()

    const agents = await fetchActiveAgents()
    const transactions = await fetchYearlyTransactions(year)
    const reserve_balances = await fetchActiveReserveBalances()
    const pay_periods = await fetchPayPeriods()
    const bonus_qualifiers = await fetchBonusQualifiers()

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Dashboard</h3>

            <div className="bg-[#1c2e4c] rounded-lg shadow p-6 grid grid-cols-3 grid-rows-3 gap-6">
                <GridNotes agents={agents} transactions={transactions} reserve_balances={reserve_balances} pay_periods={pay_periods} bonus_qualifiers={bonus_qualifiers}/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AgentsOverview agents={agents} transactions={transactions} reserve_balances={reserve_balances}/>
            </div>

            <div>
                <TopPerformers agents={agents} transactions={transactions} reserve_balances={reserve_balances}/>
            </div>
{/* 
            <div>
                <RecentTransactions transactions={transactions}/>
            </div> */}
        </div>
    )
}