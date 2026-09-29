import GridNotes from "@/app/ui/payment-log/grid"
import PaymentHistory from "@/app/ui/payment-log/payment-history"
import { fetchPayments } from "@/app/lib/data"

export default async function Page() {
    const payments = await fetchPayments()

    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className='bg-[#1c2e4c] rounded-lg shadow p-6'>
                <h3 className="text-3xl font-bold text-white">Payment Log</h3>

                <GridNotes payments={payments} />

                <PaymentHistory payments={payments} />
            </div>
        </div>
    )
}