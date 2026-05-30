
import { fetchAgentById } from '@/app/lib/data';
import AgentInformation from '@/app/ui/management/agent-information';

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const [agent] = await Promise.all([
    fetchAgentById(id),
  ]);
    return (
        <div className="container mx-auto p-6 space-y-6">
            <AgentInformation agent={agent}/>
        </div>
    );
}