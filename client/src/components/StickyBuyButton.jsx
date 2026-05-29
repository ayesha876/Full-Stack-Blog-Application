import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function StickyBuyButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-950/95 backdrop-blur border-t border-gray-800 px-4 py-3 md:hidden">
      <Link to="/checkout" className="btn-primary w-full block text-center text-lg">
        Buy Now — $97
      </Link>
    </div>
  );
}
