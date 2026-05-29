import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CountdownTimer from '../components/CountdownTimer';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const valueStack = [
  { item: 'Advanced Automation Playbooks', value: '$197' },
  { item: 'Done-For-You Email Swipe File (300+ templates)', value: '$147' },
  { item: 'List Monetization Masterclass', value: '$97' },
  { item: 'Private Community Access (Lifetime)', value: '$47' },
  { item: 'Weekly Live Q&A Coaching Calls', value: '$297' },
];

export default function UpsellPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('checkoutComplete')) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  async function handleYes() {
    setLoading(true);
    const email = sessionStorage.getItem('customerEmail') || '';
    try {
      await axios.post(`${API}/api/orders`, {
        leadEmail: email,
        productName: 'ConvertKit Pro + VIP Upgrade',
        price: 47,
        upsellAccepted: true,
      });
    } catch {
      // proceed even on error — don't block customer
    } finally {
      navigate('/thank-you');
    }
  }

  function handleNo() {
    navigate('/thank-you');
  }

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      {/* Urgency Banner */}
      <div className="bg-red-700 text-white text-center py-3 px-4 font-bold text-sm uppercase tracking-wider -mx-4 mb-0">
        ⚠️ Wait! Your Order Is Processing — Don't Close This Page
      </div>

      <div className="max-w-3xl mx-auto pt-10 text-center">
        <div className="inline-block bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
          One-Time Offer — Never Offered Again
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
          Add the{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
            VIP Upgrade
          </span>{' '}
          for Just <span className="text-orange-400">$47</span>
        </h1>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          This is a <strong className="text-white">one-time offer</strong> exclusively for new customers. You'll
          never see this page again. Add the complete VIP bundle to your order right now — it will
          never be available at this price.
        </p>

        {/* Countdown */}
        <div className="mb-10">
          <CountdownTimer minutes={10} label="This upgrade disappears in" />
        </div>

        {/* Value Stack */}
        <div className="card text-left mb-8">
          <h3 className="font-bold text-white text-lg mb-4 text-center">Everything Included in the VIP Upgrade</h3>
          <div className="space-y-3">
            {valueStack.map((v) => (
              <div key={v.item} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="text-orange-400 text-sm">✓</span>
                  <span className="text-gray-200 text-sm">{v.item}</span>
                </div>
                <span className="text-gray-600 text-sm line-through ml-4 flex-shrink-0">{v.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-orange-500/10 border border-orange-500/30 rounded-lg px-4 py-3 text-center">
            <p className="text-gray-500 text-sm">Total Value: <span className="line-through">$785</span></p>
            <p className="text-orange-400 font-black text-2xl">You Pay Only: $47</p>
          </div>
        </div>

        {/* YES Button */}
        <button
          onClick={handleYes}
          disabled={loading}
          className="btn-danger w-full text-xl mb-4 disabled:opacity-60"
        >
          {loading ? 'Adding…' : '✅ YES! Add the VIP Upgrade for Just $47 →'}
        </button>

        {/* NO Button */}
        <button
          onClick={handleNo}
          className="text-gray-600 hover:text-gray-400 text-sm underline underline-offset-4 transition-colors block mx-auto"
        >
          No thanks, I don't want the VIP upgrade. I'll pass on this one-time offer.
        </button>

        <p className="text-gray-700 text-xs mt-6">
          This charge will appear separately on your statement. Instant delivery upon confirmation.
        </p>
      </div>
    </div>
  );
}
