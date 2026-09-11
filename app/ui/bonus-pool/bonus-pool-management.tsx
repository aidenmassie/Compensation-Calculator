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
        bonus_qualifiers : postgres.RowList<BonusQualifers[]> 
    }
    ) {

    const [qualifier_id, setQualifierId] = useState('');

    return (
        <>
            <div className="bg-[#faf3ea] rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Quarterly Bonus Pool Management</h2>
                    <CreateBonusQualifier />
                </div>

            {bonus_qualifiers.length > 0
                ? 
                (
                <div className="mb-6">
                    <h3 className="font-semibold mb-3">Configured Qualifiers:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {bonus_qualifiers.map((qualifier, idx) => (
                            <div key={idx} className='bg-blue-50 border border-blue-200 rounded-lg p-4 relative group'>
                                <DeleteBonusQualifier id={qualifier.id} />
                                <div className="font-semibold text-lg">Q{qualifier.quarter} {qualifier.year}</div>
                                <div className="text-2xl font-bold text-blue-600">{qualifier.qualifier_pc} PC</div>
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
                    { qualifier_id == ''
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