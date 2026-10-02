import Form from '@/app/ui/management/agents/edit-form';
import { fetchAgentById } from '@/app/lib/data';

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const [agent] = await Promise.all([
    fetchAgentById(id),
  ]);
    return (
        <div className="container mx-auto p-6 space-y-6">
                <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Management</h3>

                <Form agent={agent}/>
        </div>
    )
}