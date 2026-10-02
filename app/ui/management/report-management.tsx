'use client'

import * as XLSX from 'xlsx';

import { PayPeriods, Agents, ReserveBalancesTable } from '@/app/lib/definitions';
import { ChangeEvent, useState } from 'react';

import { ArrowUpTrayIcon } from '@heroicons/react/24/outline';

import { createTransaction } from '@/app/lib/actions';

import { CreatePayPeriod } from '../buttons';

import postgres from 'postgres';

export default function ReportManagement(
  {
    agents,
    payPeriods,
    reserve_balances
  }
    :
    {
      agents: postgres.RowList<Agents[]>,
      payPeriods: postgres.RowList<PayPeriods[]>,
      reserve_balances: postgres.RowList<ReserveBalancesTable[]>
    }
) {
  const [file, setFile] = useState(null);
  const [payPeriod, setPayPeriod] = useState('');

  const handleFileChange = (e: any) => {
    e.preventDefault();

    if (e.target.files) {
      var files = e.target.files, f = files[0];
      var reader = new FileReader();
      // reader.onload = function (e) {
      //   var data = e.target? e.target.result : [];
      //   let readedData = XLSX.read(data, { type: 'binary', cellDates: true });
      //   const wsname = readedData.SheetNames[0];
      //   const ws = readedData.Sheets[wsname];

      //   /* Convert array to json*/
      //   const dataParse = XLSX.utils.sheet_to_json(ws, { header: 1 });
      //   setFile(dataParse);
      // };
      // reader.readAsBinaryString(f)
    }
  }

  function handleFileUpload() {
    if (!file) {
      return;
    }
    // for (let i = 1; i < file.length; i++) {
    //   if (!file[i].every(v => v === '')) {
    //     createTransaction(payPeriod, agents, reserve_balances, file[i]);
    //   }
    // }
    // setFile(null);
  }

  return (
    <div className="bg-[#1c2e4c] rounded-lg shadow p-6">
      <h2 className="text-2xl text-white font-bold mb-4 flex items-center gap-2">Report Management</h2>

      <div className="mb-4 p-4 bg-[#faf3ea] rounded-lg">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Select Pay Period</label>
        <div className="flex gap-2">
          <select
            className='flex-1 border border-gray-300 rounded px-3 py-2 bg-white'
            name='pay-periods'
            onChange={(e) => {
              setPayPeriod(e.target.value)
            }}
          >
            <option value={''}>Select Pay Period</option>

            {payPeriods?.map((payPeriod, idx) => (
              <option key={idx} value={payPeriod.id}>
                {payPeriod.label ? payPeriod.label : 'N/A'} 
              </option>
            ))}

          </select>
          <CreatePayPeriod />
        </div>
        {/* {selectedPayPeriod && (
                  <p className="text-xs text-green-700 mt-2">
                    ✓ Transactions will be tagged to: {payPeriods.find(pp => pp.id === selectedPayPeriod)?.label}
                  </p>
                )} */}
        {
        payPeriod == ''
          ?
          <div className="text-center mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
            Please select or create a pay period above before uploading your report file!
          </div>
          :
          (
            <>
              <div className={`border-2 border-dashed rounded-lg p-8 text-center transition `}>
                <input
                  type='file'
                  accept='.xlsx'
                  onChange={(e) => handleFileChange(e)}
                  disabled={payPeriod == ''}
                />
                <label
                  htmlFor="file-upload"
                  className={"cursor-pointer"}
                >
                  <ArrowUpTrayIcon className={`w-12 h-12 mx-auto mb-4 text-gray-300`} />
                  <p className="text-gray-600">
                    Click to upload your weekly Allstate report.
                  </p>
                  <p className={`text-sm mt-2 'text-gray-400`}>
                    Excel (.xlsx, .xls) files
                  </p>
                </label>
              </div>
              <button
                onClick={handleFileUpload}
                disabled={file==''}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 whitespace-nowrap"
              >
                Upload
              </button>
            </>
          )
      }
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
    </div>
  );
}