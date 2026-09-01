// A component for management bonus pool qualifiers.

'use client'

export default function BonusPoolManagement() {
    return (
        <>
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Quarterly Bonus Pool Management</h2>
                    <button
                        onClick={() => (1)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                    >
                        Set Qualifier
                    </button>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-semibold mb-3">View Bonus Pool Status:</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Year</label>
                            <input type='text' className="w-full border rounded px-3 py-2" id="bonus-year"></input>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Quarter</label>
                            <select className="w-full border rounded px-3 py-2" id="bonus-quarter">
                                <option value="1">Q1 (Jan - Mar)</option>
                                <option value="2">Q2 (Apr - Jun)</option>
                                <option value="3">Q3 (Jul - Sep)</option>
                                <option value="4">Q4 (Oct - Dec)</option>
                            </select>
                        </div>
                    </div>
                    <button
                        onClick={() => (1)}
                            className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                        >
                        Calculate Bonus Distribution
                    </button>
                </div>
            </div>
        </>
    )
}