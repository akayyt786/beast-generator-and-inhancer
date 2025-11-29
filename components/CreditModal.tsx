
import React from 'react';

interface CreditModalProps {
  onClose: () => void;
  onPurchase: () => void;
}

const CreditModal: React.FC<CreditModalProps> = ({ onClose, onPurchase }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl w-full max-w-lg shadow-xl relative transform transition-all"
           onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-center text-white mb-2">Out of Credits!</h2>
          <p className="text-center text-gray-400 mb-6">Choose a plan to continue creating amazing images.</p>

          <div className="space-y-4">
            <div className="border-2 border-indigo-500 bg-indigo-900/30 rounded-lg p-5 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">Basic Pack</h3>
                <p className="text-indigo-300 font-semibold text-2xl">50 Credits</p>
              </div>
              <button
                onClick={onPurchase}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition"
              >
                Buy for ₹199
              </button>
            </div>
            <div className="border border-gray-700 rounded-lg p-5 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">Pro Pack</h3>
                <p className="text-gray-300 font-semibold text-2xl">200 Credits</p>
              </div>
              <button
                disabled
                className="bg-gray-600 text-gray-400 font-bold py-2 px-6 rounded-lg cursor-not-allowed"
              >
                Buy for ₹499
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-6 text-center">This is a simulation. Clicking "Buy" will add 50 credits for free for this demo.</p>
        </div>
      </div>
    </div>
  );
};

export default CreditModal;
