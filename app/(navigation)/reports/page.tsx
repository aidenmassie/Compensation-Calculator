import DataOverview from "@/app/ui/reports/data-overview"

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Reports</h2>
            <DataOverview />
        </div>
    )
}