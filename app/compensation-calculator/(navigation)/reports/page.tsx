// A page that generates .pdf report files for pay periods.

import DataOverview from '@/app/ui/reports/data-overview'
import GenerateReport from '@/app/ui/reports/generate-report'

import { fetchActiveAgents, fetchActiveReserveBalances, fetchBonusQualifiers, fetchPayPeriods, fetchTransactions } from '@/app/lib/data'

export default async function Page() {
    const agents = await fetchActiveAgents()
    const payPeriods = await fetchPayPeriods()
    const transactions = await fetchTransactions()
    const bonusQualifiers = await fetchBonusQualifiers()
    const reserveBalances = await fetchActiveReserveBalances()

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Reports</h3>

            <GenerateReport
                agents={agents}
                payPeriods={payPeriods}
                transactions={transactions}
                bonusQualifiers={bonusQualifiers}
                reserveBalances={reserveBalances}
            />
            <DataOverview 
                agents={agents}
                payPeriods={payPeriods}
                transactions={transactions}
            />
        </div>
    )
}