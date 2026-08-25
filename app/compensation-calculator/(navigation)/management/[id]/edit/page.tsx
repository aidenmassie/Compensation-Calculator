import Form from '@/app/ui/management/agents/edit-form';
import { fetchAgentById } from '@/app/lib/data';

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const [agent] = await Promise.all([
    fetchAgentById(id),
  ]);
    return (
        <Form agent={agent}/>
    )
}