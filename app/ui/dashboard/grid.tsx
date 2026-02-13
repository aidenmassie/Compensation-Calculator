import { UserIcon, ArrowTrendingUpIcon, TrophyIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const notes = [
    { name: 'Total Agents', color: 'blue', icon: UserIcon },
    { name: 'YTD Production', color: 'green', icon: ArrowTrendingUpIcon },
    { name: 'QTD Production', color: 'purple', icon: ArrowTrendingUpIcon },
    { name: 'Total Comissions', color: 'emerald', icon: TrophyIcon },
    { name: 'Reserve Held', color: 'indigo', icon: DocumentTextIcon },
    { name: 'Bonus Pool', color: 'amber', icon: TrophyIcon },
    { name: 'Avg. PC per Agent', color: 'cyan', icon: ArrowTrendingUpIcon },
    { name: 'Total Pay Periods', color: 'teal', icon: DocumentTextIcon },
    { name: 'Bonus Qualifiers', color: 'pink', icon: TrophyIcon }
];

export default function GridNotes() {
    return (
        <>
            {notes.map((note) => {
                return (
                    <div key={note.name} className={`bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white cursor-pointer hover:shadow-xl transition-all transform hover:scale-105`}>
                        <div className="flex items-center justify-between mb-4">
                            <note.icon className="w-12 h-12 opacity-80" />
                            <div className="text-right">
                                <p className="text-sm font-semibold opacity-90">{note.name}</p>
                                <p className="text-4xl font-bold">2</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-blue-400">
                            <span className="text-sm font-medium">2 Active</span>
                            <span className="text-xs font-semibold">View All →</span>
                        </div>
                    </div>
                );
            })}
        </>
    );
}