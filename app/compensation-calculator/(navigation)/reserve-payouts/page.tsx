// A page that displays and manages the reserves and payouts of terminated agents.

import TerminatedAgents from '@/app/ui/reserve-payouts/terminated-agents'

import { fetchTerminatedReserveBalances } from '@/app/lib/data';


export default async function Page() {
    const reserveBalances = await fetchTerminatedReserveBalances();

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Reserve Payouts</h3>

            <TerminatedAgents reserveBalances={reserveBalances} />
        </div>
    )
}