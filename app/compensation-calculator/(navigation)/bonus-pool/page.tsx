import BonusPoolManagement from "@/app/ui/bonus-pool/bonus-pool-management";
import Grid from "@/app/ui/bonus-pool/grid";

export default function Page() {
    return (
        <div className="container mx-auto p-6">
            <div className='bg-[#1c2e4c] rounded-lg shadow p-6'>
                <h3 className="text-3xl font-bold text-white p-6">Bonus Pool Distribution</h3>

                <BonusPoolManagement bonus_qualifiers={[]}/>

                <Grid/>
            </div>
        </div>
    )
}