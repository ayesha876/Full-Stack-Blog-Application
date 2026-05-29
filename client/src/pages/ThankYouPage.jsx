import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { trackPurchase, trackPageView } from '../lib/analytics';

function generateOrderId() {
  return 'ORD-' + Date.now().toString(36).toUpperCase();
}

const shareText = encodeURIComponent('Just grabbed ConvertKit Pro at an amazing price! 🚀 Build your email list 10x faster.');
const shareUrl  = encodeURIComponent(window.location.origin);

const socialLinks = [
  {
    label: 'Share on X / Twitter',
    icon: '𝕏',
    href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
    color: 'bg-gray-800 hover:bg-gray-700',
  },
  {
    label: 'Share on Facebook',
    icon: 'f',
    href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    color: 'bg-blue-700 hover:bg-blue-600',
  },
  {
    label: 'Share on LinkedIn',
    icon: 'in',
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    color: 'bg-blue-800 hover:bg-blue-700',
  },
];

export default function ThankYouPage() {
  const orderId = useRef(generateOrderId());
  const email   = sessionStorage.getItem('customerEmail') || 'your email';

  useEffect(() => {
    trackPageView('Thank You');
    trackPurchase({ orderId: orderId.current, value: 97 });
    sessionStorage.clear();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4 py-16">
      {/* Success Icon */}
      <div className="w-24 h-24 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mb-8 animate-bounce">
        <span className="text-5xl">✅</span>
      </div>

      <h1 className="text-4xl md:text-5xl font-black text-white text-center mb-3">
        Order Confirmed!
      </h1>
      <p className="text-gray-400 text-lg text-center mb-8 max-w-xl">
        Welcome to ConvertKit Pro! Your purchase is complete and your access is being prepared.
      </p>

      {/* Order Details Card */}
      <div className="card w-full max-w-md mb-8 space-y-3">
        <div className="flex justify-between items-center py-2 border-b border-gray-800">
          <span className="text-gray-500 text-sm">Order ID</span>
          <span className="font-mono text-orange-400 text-sm font-bold">{orderId.current}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-800">
          <span className="text-gray-500 text-sm">Confirmation sent to</span>
          <span className="text-gray-200 text-sm font-medium">{email}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-gray-500 text-sm">Product</span>
          <span className="text-gray-200 text-sm font-medium">ConvertKit Pro</span>
        </div>
      </div>

      {/* Next Steps */}
      <div className="card w-full max-w-md mb-10">
        <h3 className="font-bold text-white mb-3">What Happens Next?</h3>
        <ol className="space-y-2">
          {[
            'Check your email for your login credentials.',
            'Log in to your dashboard and complete setup.',
            'Watch the quick-start tutorial (12 minutes).',
            'Create your first automation in under 30 minutes.',
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-bold mt-0.5">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      {/* Social Share */}
      <div className="w-full max-w-md text-center">
        <p className="text-gray-500 text-sm mb-4 font-medium uppercase tracking-wider">Share this deal with a friend</p>
        <div className="flex gap-3 justify-center flex-wrap">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className={`${s.color} text-white font-bold px-5 py-2 rounded-lg transition-colors text-sm flex items-center gap-2`}
            >
              <span className="font-black">{s.icon}</span> {s.label.split(' ').slice(2).join(' ')}
            </a>
          ))}
        </div>
      </div>

      <Link to="/" className="mt-12 text-gray-600 hover:text-gray-400 text-sm transition-colors underline underline-offset-4">
        ← Back to Homepage
      </Link>
    </div>
  );
}
