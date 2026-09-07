'use client'

import { fetchBonusQualifers } from '@/app/lib/data';

// A component for management bonus pool qualifiers.


export default function BonusPoolManagement({ bonus_qualifiers }: { bonus_qualifiers: Array<any>}) {

    return (
        <>
            <div className="bg-[#faf3ea] rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Quarterly Bonus Pool Management</h2>
                    <button
                        className="bg-[#4a6c93] text-white px-4 py-2 rounded hover:bg-indigo-700"
                    >
                        Set Qualifier
                    </button>
                </div>

                {bonus_qualifiers.length > 0
                ? 
                (
                <div className="mb-6">
                    <h3 className="font-semibold mb-3">Configured Qualifiers:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {bonus_qualifiers.map((qualifier, idx) => (
                            <div key={idx} className='bg-blue-50 border border-blue-200 rounded-lg p-4 relative group'>
                                <button
                                    onClick={() => {(1)}}
                                    className="absolute top-2 right-2 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                                <div className="font-semibold text-lg">Q{qualifier.quarter} {qualifier.year}</div>
                                <div className="text-2xl font-bold text-blue-600">{qualifier.qualifier_pc.toLocaleString()} PC</div>
                                <div className="text-xs text-gray-600 mt-1">Minimum to qualify</div>
                            </div>
                        ))}
                    </div>
                </div>
                ):
                <div className='text-center'>
                    <p className='text-gray-600 text-lg italic'>No bonus qualifiers.</p>
                </div>
                }

                <div className="bg-[#faf3ea] rounded-lg p-4">
                    <h3 className="font-semibold mb-3">View Bonus Pool Status:</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Year</label>
                            <input type='text' className="bg-white w-full border rounded px-3 py-2" id="bonus-year"></input>
                        </div>
                        <div>
                            <label className=" block text-sm font-medium mb-1">Quarter</label>
                            <select className="bg-white w-full border rounded px-3 py-2" id="bonus-quarter">
                                <option value="1">Q1 (Jan - Mar)</option>
                                <option value="2">Q2 (Apr - Jun)</option>
                                <option value="3">Q3 (Jul - Sep)</option>
                                <option value="4">Q4 (Oct - Dec)</option>
                            </select>
                        </div>
                    </div>
                    <button
                            className="mt-4 bg-[#101b30] text-white px-6 py-2 rounded hover:bg-green-700"
                        >
                        Calculate Bonus Distribution
                    </button>
                </div>
            </div>
        </>
    )
}