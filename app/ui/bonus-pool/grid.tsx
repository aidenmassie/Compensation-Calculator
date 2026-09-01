// A component for management bonus pool qualifiers.

export default function Grid() {
    const stats = [
        { name: 'Bonus-Eligible Agents', value: 0},
        { name: 'Configured Quarters', value: 0},
        { name: 'YTD Bonus Pool', value: 0},
    ];

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => {
                    return(
                        <div key={idx} className="bg-white rounded-lg shadow p-6">
                            <div className="text-sm text-gray-600">{stat.name}</div>
                            <div className="text-3xl font-bold">{stat.value}</div>
                        </div>
                    )               
                })}
            </div>
        </>
    )
}