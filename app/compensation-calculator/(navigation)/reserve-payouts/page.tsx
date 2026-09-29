import { fetchReserveBalances } from "@/app/lib/data";
import TerminatedAgents from "@/app/ui/reserve-payouts/terminated-agents"

export default async function Page() {
    const reserveBalances = await fetchReserveBalances();
    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className='bg-[#1c2e4c] rounded-lg shadow p-6'>
                <h3 className="text-3xl font-bold text-white">Reserve Payouts</h3>

                <TerminatedAgents reserveBalances={reserveBalances} />
            </div>
        </div>
    )
}