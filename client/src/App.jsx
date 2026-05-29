import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CheckoutPage from './pages/CheckoutPage';
import UpsellPage from './pages/UpsellPage';
import ThankYouPage from './pages/ThankYouPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"           element={<LandingPage />} />
        <Route path="/checkout"   element={<CheckoutPage />} />
        <Route path="/upsell"     element={<UpsellPage />} />
        <Route path="/thank-you"  element={<ThankYouPage />} />
      </Routes>
    </BrowserRouter>
  );
}
