'use client';

import { ChangeEvent } from "react";
import { fetchPayPeriods } from "@/app/lib/data";

export default function ReportManagement() {
    const payPeriods = [{}];

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
      console.log(1);
		  console.log(e.target.files[0]);
	  };

    return (
        <>
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📅 Select Pay Period
                </label>
                <div className="flex gap-2">
                  <select
                    className="flex-1 border border-gray-300 rounded px-3 py-2 bg-white"
                  >
                    <option value="">-- Select Pay Period --</option>
                    {payPeriods.map(payPeriod => (
                      <option key={payPeriod.id} value={payPeriod.id}>
                        {payPeriod.label}
                      </option>
                    ))}
                  </select>
                  {/* <button
                    onClick={() => setShowPayPeriodModal(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 whitespace-nowrap"
                  >
                    + New Period
                  </button> */}
                </div>
                {/* {selectedPayPeriod && (
                  <p className="text-xs text-green-700 mt-2">
                    ✓ Transactions will be tagged to: {payPeriods.find(pp => pp.id === selectedPayPeriod)?.label}
                  </p>
                )} */}
              </div>
              
              <div className={`border-2 border-dashed rounded-lg p-8 text-center transition `}>
                {/* {!selectedPayPeriod && (
                  <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
                    ⚠️ Please select or create a pay period above before uploading
                  </div>
                )} */}
                <input 
                  type="file"
                  onChange={handleFileChange}
                />
                <label 
                  htmlFor="file-upload" 
                  className={"cursor-pointer"}
                >
                  {/* <Upload className={`w-12 h-12 mx-auto mb-4 text-gray-300`} /> */}
                  <p className="text-gray-600">
                    Click to upload your weekly Allstate report
                  </p>
                  <p className={`text-sm mt-2 'text-gray-400`}>
                    Excel (.xlsx, .xls) files
                  </p>
                </label>
              </div>
              {/* {(
                <div className={`mt-4 p-3 rounded ${
                  uploadStatus.includes('✗') 
                    ? 'bg-red-50 text-red-700 border border-red-200' 
                    : uploadStatus.includes('✓')
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                }`}>
                  {uploadStatus}
                </div>
              )} */}
              <div className="mt-4 text-sm text-gray-600">
                <p><strong>Expected columns:</strong> Rep Code From, Rep Name From, Earned Amount (PAC), Production Credit (PC), Gross Dealer Concession (GDC)</p>
              </div>
            </>
    );
}