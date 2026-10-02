import BonusPoolDistribution from '@/app/ui/bonus-pool/bonus-pool-distribution';
import { fetchBonusQualifierById, fetchQualifyingAgents, fetchQuarterlyTransactions } from '@/app/lib/data';

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const [bonus_qualifier] = await Promise.all([
        fetchBonusQualifierById(id),
    ]);

    const qualifying_agents = await fetchQualifyingAgents()
    const transactions = await fetchQuarterlyTransactions(bonus_qualifier)

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Bonus Pool</h3>

            <BonusPoolDistribution bonus_qualifier={bonus_qualifier} agents={qualifying_agents} transactions={transactions}/>
        </div>
    );
}