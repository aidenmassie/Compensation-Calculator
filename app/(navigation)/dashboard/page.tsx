import GridNotes from "@/app/ui/dashboard/grid"

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>

            <div className="grid grid-cols-3 grid-rows-3 gap-6">
                <GridNotes/>
            </div>
        </div>
    )
}