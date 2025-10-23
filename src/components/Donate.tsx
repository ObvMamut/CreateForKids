import { useState } from 'react';
import { CreditCard, Heart, Shield } from 'lucide-react';

const amounts = [50, 100, 250, 500];

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');

  const handleDonate = () => {
    const amount = selectedAmount || parseFloat(customAmount);
    if (amount) {
      alert(`Thank you for your generous donation of $${amount}! This is a demo - no actual payment will be processed.`);
    }
  };

  return (
    <section id="donate" className="py-12 lg:py-24 bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10 lg:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-4 lg:mb-6">MAKE A DIFFERENCE</h2>
          <div className="w-24 h-2 bg-pink-400 mx-auto mb-4 lg:mb-6"></div>
          <p className="text-lg lg:text-xl text-pink-200 max-w-3xl mx-auto font-semibold">
            Your contribution directly impacts lives. Every dollar brings us closer to creating lasting change in communities worldwide.
          </p>
        </div>

        <div className="bg-white p-6 lg:p-12 border-4 lg:border-8 border-pink-400">
          <h3 className="text-2xl lg:text-3xl text-purple-900 mb-6 lg:mb-8 text-center">CHOOSE YOUR IMPACT</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4 mb-6 lg:mb-8">
            {amounts.map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount('');
                }}
                className={`p-4 lg:p-6 border-2 lg:border-4 font-bold text-xl lg:text-2xl ${
                  selectedAmount === amount
                    ? 'bg-purple-700 text-white border-purple-900'
                    : 'bg-pink-50 text-purple-900 border-pink-300 hover:border-purple-700'
                }`}
              >
                ${amount}
              </button>
            ))}
          </div>

          <div className="mb-6 lg:mb-8">
            <label className="block text-purple-900 font-bold mb-2 lg:mb-3 text-base lg:text-lg">
              OR ENTER CUSTOM AMOUNT
            </label>
            <div className="relative">
              <span className="absolute left-3 lg:left-4 top-1/2 transform -translate-y-1/2 text-purple-900 font-bold text-lg lg:text-xl">
                $
              </span>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount(null);
                }}
                placeholder="0"
                className="w-full pl-8 lg:pl-10 pr-3 lg:pr-4 py-3 lg:py-4 border-2 lg:border-4 border-pink-300 focus:border-purple-700 outline-none text-lg lg:text-xl font-bold text-purple-900"
              />
            </div>
          </div>

          <button
            onClick={handleDonate}
            disabled={!selectedAmount && !customAmount}
            className="w-full bg-gradient-to-r from-pink-400 to-purple-700 text-white py-4 lg:py-5 text-xl lg:text-2xl font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 lg:gap-3 mb-6 lg:mb-8"
          >
            <Heart className="w-6 h-6 lg:w-8 lg:h-8 fill-white" />
            DONATE NOW
          </button>

          <div className="grid md:grid-cols-3 gap-3 lg:gap-6">
            <div className="flex items-center gap-2 lg:gap-3 p-3 lg:p-4 bg-pink-50 border-2 border-pink-300">
              <Shield className="w-6 h-6 lg:w-8 lg:h-8 text-purple-700 flex-shrink-0" />
              <span className="text-sm lg:text-base text-purple-900 font-semibold">100% Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 lg:gap-3 p-3 lg:p-4 bg-pink-50 border-2 border-pink-300">
              <CreditCard className="w-6 h-6 lg:w-8 lg:h-8 text-purple-700 flex-shrink-0" />
              <span className="text-sm lg:text-base text-purple-900 font-semibold">Tax Deductible</span>
            </div>
            <div className="flex items-center gap-2 lg:gap-3 p-3 lg:p-4 bg-pink-50 border-2 border-pink-300">
              <Heart className="w-6 h-6 lg:w-8 lg:h-8 text-purple-700 flex-shrink-0" />
              <span className="text-sm lg:text-base text-purple-900 font-semibold">Direct Impact</span>
            </div>
          </div>
        </div>

        <div className="mt-8 lg:mt-12 text-center">
          <p className="text-pink-200 text-sm lg:text-lg">
            Questions about donating? Contact us at <span className="font-bold text-white">donate@hopefoundation.org</span>
          </p>
        </div>
      </div>
    </section>
  );
}
