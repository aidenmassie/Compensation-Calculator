
import AgentsList from './agent-list';
import { CreateAgent } from '@/app/ui/buttons';

const attributes = [
  { name: 'ID'},
  { name: 'Name'},
  { name: 'Tier'},
  { name: 'YTD PC'},
  { name: 'QTD PC'},
  { name: 'Actions'},
];

export default function AgentManagement() {

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold mb-4">Agent Management</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {attributes?.map(attribute => (
                <th key={attribute.name} className="px-4 py-3 text-left">{attribute.name}</th>
              ))}
            </tr>
          </thead>
          {/* <AgentsList /> */}
        </table>
      </div>
    </div>
  );
}