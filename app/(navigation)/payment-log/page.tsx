import GridNotes from "@/app/ui/payment-log/grid"

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6 justify-between items-center">
            <h2 className="text-3xl font-bold text-gray-800">Payment Log</h2>
            {/* <button
            onClick={() => console.log()}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold flex items-center gap-2"
            >
            <span className="text-xl">+</span> Log Payment
            </button> */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <GridNotes />
            </div>
        </div>
    )
}