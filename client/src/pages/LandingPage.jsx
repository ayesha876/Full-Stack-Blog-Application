import { Link } from 'react-router-dom';
import CountdownTimer from '../components/CountdownTimer';
import TestimonialCard from '../components/TestimonialCard';
import StickyBuyButton from '../components/StickyBuyButton';

const benefits = [
  {
    icon: '⚡',
    title: 'Lightning-Fast Growth',
    desc: 'Build and scale your email list 10x faster with proven automation sequences that work while you sleep.',
  },
  {
    icon: '📈',
    title: 'Proven Results',
    desc: 'Join 12,000+ creators who have used ConvertKit Pro to generate consistent revenue from their audience.',
  },
  {
    icon: '🛡️',
    title: '30-Day Guarantee',
    desc: 'Not satisfied? Get a full refund within 30 days, no questions asked. Zero risk, all reward.',
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Course Creator',
    quote: 'I went from 200 to 8,000 subscribers in 90 days. The automation features alone paid for themselves in the first week.',
  },
  {
    name: 'Marcus Williams',
    role: 'Freelance Designer',
    quote: 'ConvertKit Pro changed everything. My open rates jumped to 58% and I landed 3 new clients from a single email.',
  },
  {
    name: 'Priya Patel',
    role: 'Online Coach',
    quote: 'This is the only email tool I recommend to my clients. Clean interface, powerful automations, incredible support.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-gray-950/90 backdrop-blur border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="font-black text-xl text-white">
            Convert<span className="text-orange-500">Kit</span> Pro
          </span>
          <Link to="/checkout" className="btn-primary py-2 px-5 text-sm hidden md:inline-block">
            Buy Now — $97
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-16 pb-12 text-center">
        <div className="inline-block bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
          🔥 Limited Time — Save 70% Today Only
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
          Grow Your Email List{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
            10x Faster
          </span>{' '}
          Starting Today
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          The proven email marketing system used by 12,000+ creators to build an engaged audience
          and generate consistent revenue — for a <strong className="text-white">one-time payment of $97</strong>.
        </p>

        {/* Product Image Placeholder */}
        <div className="w-full max-w-2xl mx-auto aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 mb-10 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-3">📧</div>
            <p className="text-gray-500 text-sm">Product Preview</p>
          </div>
        </div>

        <Link to="/checkout" className="btn-primary text-xl inline-block">
          Buy Now — $97 →
        </Link>
        <p className="text-gray-600 text-sm mt-3">One-time payment • Instant access • 30-day guarantee</p>
      </section>

      {/* Countdown */}
      <section className="max-w-xl mx-auto px-4 pb-14">
        <CountdownTimer minutes={15} label="This special price expires in" />
      </section>

      {/* Benefits */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-black text-center text-white mb-3">
          Everything You Need to Succeed
        </h2>
        <p className="text-center text-gray-500 mb-12">No tech skills required. Start seeing results in 24 hours.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="card text-center hover:border-orange-500/40 transition-colors">
              <div className="text-5xl mb-4">{b.icon}</div>
              <h3 className="font-bold text-lg text-white mb-2">{b.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-900/50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-white mb-3">Real Results From Real People</h2>
          <p className="text-center text-gray-500 mb-12">Join thousands of creators already succeeding with ConvertKit Pro.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-black text-white mb-4">Ready to Transform Your Business?</h2>
        <p className="text-gray-400 mb-8">This offer won't last. Secure your copy now before the price goes up.</p>
        <Link to="/checkout" className="btn-danger text-xl inline-block">
          Yes, I Want Access Now — $97
        </Link>
        <p className="text-gray-600 text-xs mt-4">
          🔒 Secure checkout • 30-day money back guarantee • Instant digital delivery
        </p>
      </section>

      <StickyBuyButton />

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} ConvertKit Pro. All rights reserved.</p>
        <p className="mt-1">Results may vary. Testimonials are from real customers.</p>
      </footer>
    </div>
  );
}
