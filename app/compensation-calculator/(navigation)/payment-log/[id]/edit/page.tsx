import Form from '@/app/ui/payment-log/edit-form';
import { fetchPaymentById } from '@/app/lib/data';

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const [payment] = await Promise.all([
    fetchPaymentById(id),
  ]);
    return (
        <Form payment={payment}/>
    )
}