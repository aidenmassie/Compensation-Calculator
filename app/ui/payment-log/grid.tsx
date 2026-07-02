import { UserIcon, ArrowTrendingUpIcon, TrophyIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const notes = [
    { name: 'YTD Payments', text: 'Year to Date', color: 'green', icon: TrophyIcon, value: 0.0},
    { name: 'Total Payments', text: 'Payment Records', color: 'blue', icon: ArrowTrendingUpIcon, value: 0},
    { name: 'This Month', text: 'Current Month', color: 'purple', icon: DocumentTextIcon, value:  0.0},
    { name: 'Agents Paid', text: 'Unique Agents', color: 'amber', icon: UserIcon, value: 0},
];

export default async function GridNotes() {
    return (
        <>
            {notes.map((note) => {
                return (
                    <div key={note.name} className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <note.icon className="w-10 h-10 opacity-80" />
                  <div className="text-right">
                    <p className="text-sm font-semibold opacity-90">{note.name}</p>
                    <p className="text-3xl font-bold">
                      {note.value}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-blue-400">
                  <span className="text-sm font-medium">{note.text}</span>
                </div>
              </div>
                );
            })}
        </>
    );
}