import { fetchAgents, fetchPayPeriods } from '@/app/lib/data';
import Form from '@/app/ui/payment-log/create-form';

export default async function Page() {
    const agents = await fetchAgents()
    const payPeriods = await fetchPayPeriods()

    return (
        <div className="container mx-auto p-6 space-y-6">
            <h3 className="bg-[#1c2e4c] rounded-lg shadow p-6 text-3xl font-bold text-white">Management</h3>
            <Form agents={agents} payPeriods={payPeriods}/>
        </div>
    )
}