const badges = [
  { icon: '🔒', title: 'SSL Secured', sub: '256-bit encryption' },
  { icon: '✅', title: 'Secure Checkout', sub: 'Your data is safe' },
  { icon: '💰', title: '30-Day Guarantee', sub: 'Full money back' },
];

export default function TrustBadges() {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {badges.map((b) => (
        <div key={b.title} className="flex items-center gap-2 bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-2">
          <span className="text-2xl">{b.icon}</span>
          <div>
            <p className="text-xs font-bold text-gray-200">{b.title}</p>
            <p className="text-xs text-gray-500">{b.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
