import TerminatedAgents from "@/app/ui/reserve-payouts/terminated-agents"

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Reserve Payouts</h2>
            {/* <button
            onClick={() => console.log()}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold flex items-center gap-2"
            >
            <span className="text-xl">+</span> Log Payment
            </button> */}
            <TerminatedAgents />
        </div>
    )
}