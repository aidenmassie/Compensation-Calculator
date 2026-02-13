import DataManagement from "@/app/ui/management/data-management";
import AgentManagement from "@/app/ui/management/agent-management";
import ReportManagement from "@/app/ui/management/report-management";

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Management</h2>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                {/* <Upload className="w-6 h-6 text-indigo-600" /> */}
                Report Management
                <ReportManagement/>
              </h2>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                Agent Management
              </h2>
              <AgentManagement/>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                Data Management
              </h2>
              <DataManagement/>
            </div>
        </div>
    )
}