import { UserIcon, ArrowTrendingUpIcon, TrophyIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { fetchActiveAgents } from "@/app/lib/data"; 

export default async function GridNotes() {
    const agents = await fetchActiveAgents();
    const numAgents = agents.length

    const notes = [
        { name: 'Total Agents', color: 'blue', icon: UserIcon, data: numAgents, text: `${numAgents} Active`},
        { name: 'YTD Production', color: 'green', icon: ArrowTrendingUpIcon, data: '', text: ''},
        { name: 'QTD Production', color: 'purple', icon: ArrowTrendingUpIcon, data: '', text: ''},
        { name: 'Total Comissions', color: 'emerald', icon: TrophyIcon, data: '', text: ''},
        { name: 'Reserve Held', color: 'indigo', icon: DocumentTextIcon, data: '', text: ''},
        { name: 'Bonus Pool', color: 'amber', icon: TrophyIcon, data: '', text: ''},
        { name: 'Avg. PC per Agent', color: 'cyan', icon: ArrowTrendingUpIcon, data: '', text: ''},
        { name: 'Total Pay Periods', color: 'teal', icon: DocumentTextIcon, data: '', text: ''},
        { name: 'Bonus Qualifiers', color: 'pink', icon: TrophyIcon, data: '', text: ''}
    ];

    return (
        <>
            {notes.map((note) => {
                return (
                    <div key={note.name} className={`bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white cursor-pointer hover:shadow-xl transition-all transform hover:scale-105`}>
                        <div className="flex items-center justify-between mb-4">
                            <note.icon className="w-12 h-12 opacity-80" />
                            <div className="text-right">
                                <p className="text-sm font-semibold opacity-90">{note.name}</p>
                                <p className="text-4xl font-bold">{note.data}</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-blue-400">
                            <span className="text-sm font-medium">{note.text}</span>
                            <span className="text-xs font-semibold">View All →</span>
                        </div>
                    </div>
                );
            })}
        </>
    );
}