'use client'

import * as XLSX from 'xlsx';

import { PayPeriods } from '@/app/lib/definitions';
import { useState } from 'react';

import { createTransaction } from '@/app/lib/actions';

export default function ReportManagement({ payPeriods }: { payPeriods: PayPeriods[] }) {
    const [selectedPayPeriod, setSelectedPayPeriod] = useState(null);

    function handleChange(e) {
      setSelectedPayPeriod(e.target.value ? e.target.value : null)
    }

    const handleFileUpload = (e) => {
      e.preventDefault();

      var files = e.target.files, f = files[0];
      var reader = new FileReader();
      reader.onload = function (e) {
          var data = e.target.result;
          let readedData = XLSX.read(data, {type: 'binary'});
          const wsname = readedData.SheetNames[0];
          const ws = readedData.Sheets[wsname];

          /* Convert array to json*/
          const dataParse = XLSX.utils.sheet_to_json(ws, {header:1});

          for(let i = 1; i < dataParse.length; i++) {
            if(!dataParse[i] .every( v => v === '' )) {
              createTransaction(selectedPayPeriod,dataParse[i]);
            }
          }
      };
      reader.readAsBinaryString(f)
    }

    return (
      <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">Report Management</h2>
            
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📅 Select Pay Period
                </label>
                <div className="flex gap-2">
                  <select
                    className="flex-1 border border-gray-300 rounded px-3 py-2 bg-white"
                    onChange={(e) => handleChange(e) }
                  >
                    <option key={''} value={''} >-- Select Pay Period --</option>
                    {payPeriods?.map(payPeriod => (
                      <option key={payPeriod.id} value={payPeriod.id}>
                        {payPeriod.label}
                      </option>
                    ))}
                    
                  </select>
                  {/* <button
                    onClick={() => console.log(selectedPayPeriod)}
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
                {!selectedPayPeriod===null && (
                  <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
                    ⚠️ Please select or create a pay period above before uploading
                  </div>
                )}
                <input 
                  type="file"
                  onChange={(e) => handleFileUpload(e)}
                  disabled={!selectedPayPeriod===null}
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
            </div>
    );
}