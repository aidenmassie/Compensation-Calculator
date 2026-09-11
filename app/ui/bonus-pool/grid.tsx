// A component for management bonus pool qualifiers.

import postgres from 'postgres';
import { BonusQualifers, Agents } from '@/app/lib/definitions';

export default function Grid(
    { 
        bonus_qualifiers, 
        qualifying_agents, 
        YTD 
    }
    : 
    { 
        bonus_qualifiers : postgres.RowList<BonusQualifers[]>, 
        qualifying_agents : postgres.RowList<Agents[]>, 
        YTD : postgres.RowList<postgres.Row[]> 
    }
    ) {

    const stats = [
        { name: 'Bonus-Eligible Agents', value: `${qualifying_agents.length} Junior & Senior Agents`},
        { name: 'Configured Quarters', value: `${bonus_qualifiers.length} Quarters`},
        { name: 'YTD Bonus Pool', value: `$${YTD[0].sum}`},
    ];

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 pb-6">
                {stats.map((stat, idx) => {
                    return(
                        <div key={idx} className="bg-[#faf3ea] rounded-lg shadow p-6">
                            <h1 className='text-xl text-black font-bold'>{stat.name}</h1>
                            <div className='text-sm text-black'>{stat.value}</div>
                        </div>
                    )               
                })}
            </div>
        </>
    )
}