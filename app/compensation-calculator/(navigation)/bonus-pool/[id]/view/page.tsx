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
        <BonusPoolDistribution bonus_qualifier={bonus_qualifier} agents={qualifying_agents} transactions={transactions}/>
    );
}