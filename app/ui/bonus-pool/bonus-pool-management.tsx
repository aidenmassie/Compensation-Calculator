'use client'

// A component for management bonus pool qualifiers.

import Link from 'next/link';
import { CreateBonusQualifier, DeleteBonusQualifier } from '../buttons';
import postgres from 'postgres';
import { BonusQualifers } from '@/app/lib/definitions';
import { useState } from 'react';

export default function BonusPoolManagement(
    {
        bonus_qualifiers
    }
        :
        {
            bonus_qualifiers: postgres.RowList<BonusQualifers[]>
        }
) {

    const [qualifier_id, setQualifierId] = useState('');

    const today = new Date();
    let current_quarter = 1;

    switch (today.getMonth()) {
        case 11:
        case 10:
        case 9:
            current_quarter = 4;
            break;
        case 8:
        case 7:
        case 6:
            current_quarter = 3;
            break;
        case 5:
        case 4:
        case 3:
            current_quarter = 2;
            break;
    }

    const current_qualifier = bonus_qualifiers.filter(qualifier => qualifier.quarter == current_quarter && qualifier.year == today.getFullYear())[0]
    const upcoming_qualifier = bonus_qualifiers.filter(qualifier => qualifier.quarter == (current_quarter + 1) && qualifier.year == today.getFullYear())[0]


    console.log(current_quarter)
    console.log(bonus_qualifiers)
    return (
        <>
            <div className="bg-[#faf3ea] rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Quarterly Bonus Pool Management</h2>
                    <CreateBonusQualifier />
                </div>

                <div className="mb-6">
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <h3 className="font-semibold mb-3 text-center">Current Bonus Qualifier</h3>
                            {
                                current_qualifier
                                    ?
                                    (
                                        <div className='bg-blue-50 border border-blue-200 rounded-lg p-4 relative group'>
                                            <DeleteBonusQualifier id={current_qualifier.id} />
                                            <div className="font-semibold text-lg">{`Quarter ${current_qualifier.quarter} ${current_qualifier.year}`}</div>
                                            <div className="text-2xl font-bold text-blue-600">{current_qualifier.qualifier_pc} PC</div>
                                            <div className="text-xs text-gray-600 mt-1">Minimum to qualify</div>
                                        </div>
                                    )
                                    :
                                    (
                                        <div className='text-center'>
                                            <p className='text-gray-600 text-lg italic'>Latest bonus qualifier not set!</p>
                                        </div>
                                    )
                            }
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3 text-center">Upcoming Bonus Qualifier</h3>
                            {
                                upcoming_qualifier
                                    ?
                                    (
                                        <div className='bg-blue-50 border border-blue-200 rounded-lg p-4 relative group'>
                                            <DeleteBonusQualifier id={upcoming_qualifier.id} />
                                            <div className="font-semibold text-lg">{`Quarter ${upcoming_qualifier.quarter} ${upcoming_qualifier.year}`}</div>
                                            <div className="text-2xl font-bold text-blue-600">{upcoming_qualifier.qualifier_pc} PC</div>
                                            <div className="text-xs text-gray-600 mt-1">Minimum to qualify</div>
                                        </div>
                                    )
                                    :
                                    (
                                        <div className='text-center'>
                                            <p className='text-gray-600 text-lg italic'>Upcoming bonus qualifier not set!</p>
                                        </div>
                                    )
                            }
                        </div>
                    </div>
                </div>

                <div className="bg-[#faf3ea] rounded-lg p-4">
                    <h3 className="font-semibold mb-3">View Bonus Pool Status:</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className=" block text-sm font-medium mb-1">Quarter</label>
                            <select
                                className="bg-white w-full border rounded px-3 py-2"
                                onChange={(e) => {
                                    setQualifierId(e.target.value)
                                }}
                            >
                                <option value="">Select Quarter</option>
                                {bonus_qualifiers.map((qualifier, idx) => (
                                    <option key={idx} value={qualifier.id}>Q{qualifier.quarter} {qualifier.year}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {qualifier_id == ''
                        ?
                        <span className='mt-4 bg-black text-white px-6 py-2 rounded'>
                            Calculate Bonus Distribution
                        </span>
                        :
                        <Link
                            href={`/compensation-calculator/bonus-pool/${qualifier_id}/view/`}
                            className='mt-4 bg-[#101b30] text-white px-6 py-2 rounded hover:bg-green-700'
                        >
                            Calculate Bonus Distribution
                        </Link>
                    }
                </div>
            </div>
        </>
    )
}