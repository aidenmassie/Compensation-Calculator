import DataManagement from "@/app/ui/management/data-management";
import AgentManagement from "@/app/ui/management/agent-management";
import ReportManagement from "@/app/ui/management/report-management";
import { CreateAgent } from '@/app/ui/management/buttons';

export default function Page() {
    return (
        <div className="container mx-auto p-6 space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Management</h2>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                {/* <Upload className="w-6 h-6 text-indigo-600" /> */}
                Report Management
              </h2>
              <ReportManagement/>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold mb-4">
                Agent Management
              </h2>
              <CreateAgent/>
              </div>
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