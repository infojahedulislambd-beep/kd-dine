/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        <img src="https://cdn-icons-png.flaticon.com/512/3443/3443338.png" className="w-24 h-24 mx-auto mb-6" alt="Logo" />
        <h1 className="text-3xl font-bold text-orange-600 mb-2">কাচ্চি ডাইন</h1>
        <p className="text-gray-600 mb-8">শাখা মানিকগঞ্জ - ফুড অর্ডারিং সিস্টেম</p>
        
        <div className="space-y-4">
          <a 
            href="/user.html" 
            className="block w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            কাস্টমার অ্যাপ (User App)
          </a>
          
          <a 
            href="/admin.html" 
            className="block w-full py-4 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            অ্যাডমিন প্যানেল (Admin Panel)
          </a>
        </div>
        
        <p className="mt-8 text-xs text-gray-400">
          পাসওয়ার্ড: admin123 (অ্যাডমিন প্যানেলের জন্য)
        </p>
      </div>
    </div>
  );
}
