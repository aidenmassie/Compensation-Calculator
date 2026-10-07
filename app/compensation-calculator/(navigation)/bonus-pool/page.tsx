import BonusPoolManagement from "@/app/ui/bonus-pool/bonus-pool-management";
import Grid from "@/app/ui/bonus-pool/grid";
import { fetchBonusQualifiers, fetchQualifyingAgents, fetchSummedYTD } from '@/app/lib/data';

export default async function Page() {
    const year = new Date().getFullYear()

    const bonus_qualifiers = await fetchBonusQualifiers()
    const qualifying_agents = await fetchQualifyingAgents()
    const YTD = [{ sum: 0 }]

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Bonus Pool</h3>

            <BonusPoolManagement bonus_qualifiers={bonus_qualifiers} />

            <Grid bonus_qualifiers={bonus_qualifiers} qualifying_agents={qualifying_agents} YTD={YTD} />
        </div>
    )
}