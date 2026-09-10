import BonusPoolManagement from "@/app/ui/bonus-pool/bonus-pool-management";
import Grid from "@/app/ui/bonus-pool/grid";
import { fetchBonusQualifers, fetchQualifyingAgents, fetchSummedYTD } from '@/app/lib/data';

export default async function Page() {
    const year = new Date().getFullYear()
    
    const bonus_qualifiers = await fetchBonusQualifers()
    const qualifying_agents = await fetchQualifyingAgents()
    const YTD = await fetchSummedYTD(year)

    return (
        <div className="container mx-auto p-6">
            <div className='bg-[#1c2e4c] rounded-lg shadow p-6'>
                <h3 className="text-3xl font-bold text-white p-6">Bonus Pool Distribution</h3>

                <BonusPoolManagement bonus_qualifiers={bonus_qualifiers}/>

                <Grid bonus_qualifiers={bonus_qualifiers} qualifying_agents={qualifying_agents} YTD={YTD}/>
            </div>
        </div>
    )
}