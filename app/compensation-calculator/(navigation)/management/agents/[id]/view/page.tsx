
import { fetchAgentById, fetchReserveBalanceById, fetchTransactionsByAgentId } from '@/app/lib/data';
import AgentInformation from '@/app/ui/management/agents/agent-information';
import AgentSummary from '@/app/ui/management/agents/agent-summary';

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const [agent, reserveBalance] = await Promise.all([
        fetchAgentById(id),
        fetchReserveBalanceById(id),
    ]);
    const [transactions] = await Promise.all([
        fetchTransactionsByAgentId(agent.agent_id)
    ]);

    return (
        <div className="container mx-auto p-6 space-y-6">
            <AgentInformation agent={agent} reserveBalance={reserveBalance} transactions={transactions}/>
            <AgentSummary agent={agent} reserveBalance={reserveBalance} transactions={transactions}/>
        </div>
    );
}