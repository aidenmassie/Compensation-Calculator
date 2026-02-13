
export default function ReportManagement() {
    return (
        <>
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📅 Select Pay Period
                </label>
                {(
                  <div className="mb-3 p-3 bg-indigo-50 border border-indigo-200 rounded">
                    <p className="text-sm text-indigo-800 mb-2">
                      🚀 <strong>Quick Setup:</strong> Generate all 52 weekly pay periods for 2026 (Thu-Wed schedule)
                    </p>
                    {/* <button
                      onClick={generate2026PayPeriods}
                      className="w-full bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold"
                    >
                      Generate 2026 Pay Periods
                    </button> */}
                  </div>
                )}
                <div className="flex gap-2">
                  {/* <select
                    value={selectedPayPeriod}
                    onChange={(e) => setSelectedPayPeriod(e.target.value)}
                    className="flex-1 border border-gray-300 rounded px-3 py-2 bg-white"
                  >
                    <option value="">-- Select or Create Pay Period --</option>
                    {payPeriods.map(pp => (
                      <option key={pp.id} value={pp.id}>
                        {pp.label}
                      </option>
                    ))}
                  </select>
                  <button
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
                {/* <input 
                  type="file" 
                  accept=".xlsx,.xls" 
                  className="hidden" 
                  id="file-upload"
                  onChange={handleFileUpload}
                  disabled={!selectedPayPeriod}
                />
                <label 
                  htmlFor="file-upload" 
                  className={selectedPayPeriod ? "cursor-pointer" : "cursor-not-allowed"}
                >
                  <Upload className={`w-12 h-12 mx-auto mb-4 ${selectedPayPeriod ? 'text-gray-400' : 'text-gray-300'}`} />
                  <p className={selectedPayPeriod ? "text-gray-600" : "text-gray-400"}>
                    Click to upload your weekly Allstate report
                  </p>
                  <p className={`text-sm mt-2 ${selectedPayPeriod ? 'text-gray-500' : 'text-gray-400'}`}>
                    Excel (.xlsx, .xls) files
                  </p>
                </label> */}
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