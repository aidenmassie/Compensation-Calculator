import GridNotes from "@/app/ui/payment-log/grid"
import PaymentHistory from "@/app/ui/payment-log/payment-history"
import { CreatePayment } from "@/app/ui/buttons"

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Payment Log</h2>
                <CreatePayment />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <GridNotes />
            </div>
            <div>
                <PaymentHistory />
            </div>
        </div>
    )
}