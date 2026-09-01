import BonusPoolManagement from "@/app/ui/bonus-pool/bonus-pool-management";
import Grid from "@/app/ui/bonus-pool/grid";

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <BonusPoolManagement/>
            <Grid/>
        </div>
    )
}