import TerminatedAgents from "@/app/ui/reserve-payouts/terminated-agents"

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Reserve Payouts</h2>
            <TerminatedAgents />
        </div>
    )
}