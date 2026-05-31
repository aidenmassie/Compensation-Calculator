import { fetchAgents, fetchPayPeriods } from '@/app/lib/data';
import Form from '@/app/ui/payment-log/create-form';

export default async function Page() {
    const agents = await fetchAgents()
    const payPeriods = await fetchPayPeriods()

    return (
        <Form agents={agents} payPeriods={payPeriods}/>
    )
}