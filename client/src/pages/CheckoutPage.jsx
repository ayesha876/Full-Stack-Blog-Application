import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import TrustBadges from '../components/TrustBadges';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const PRODUCT = {
  name: 'ConvertKit Pro',
  price: 97,
  items: [
    'Full Email Marketing Suite',
    'Unlimited Automations',
    'Landing Page Builder',
    'Advanced Analytics Dashboard',
    'Priority Support Access',
    'Lifetime Updates',
  ],
};

function formatCard(val) {
  return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(val) {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
  return digits;
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', card: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  function validate() {
    const errs = {};
    if (!form.name.trim())  errs.name  = 'Full name is required.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = 'A valid email address is required.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7)
      errs.phone = 'A valid phone number is required.';
    if (form.card.replace(/\s/g, '').length < 16)
      errs.card = 'Enter a valid 16-digit card number.';
    if (!form.expiry || form.expiry.length < 5)
      errs.expiry = 'Enter expiry as MM/YY.';
    if (!form.cvv || form.cvv.length < 3)
      errs.cvv = 'CVV must be 3–4 digits.';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    let v = value;
    if (name === 'card')   v = formatCard(value);
    if (name === 'expiry') v = formatExpiry(value);
    if (name === 'cvv')    v = value.replace(/\D/g, '').slice(0, 4);
    setForm((f) => ({ ...f, [name]: v }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setServerError('');
    try {
      await axios.post(`${API}/api/leads`, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      });
      await axios.post(`${API}/api/orders`, {
        leadEmail: form.email.trim(),
        productName: PRODUCT.name,
        price: PRODUCT.price,
        upsellAccepted: false,
      });
      sessionStorage.setItem('checkoutComplete', 'true');
      sessionStorage.setItem('customerEmail', form.email.trim());
      navigate('/upsell');
    } catch {
      setServerError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="font-black text-2xl text-white">
          Convert<span className="text-orange-500">Kit</span> Pro
        </span>
        <p className="text-gray-500 text-sm mt-1">Secure Checkout</p>
      </div>

      <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8 items-start">
        {/* Form — left */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} noValidate className="card space-y-5">
            <h2 className="text-xl font-bold text-white">Your Information</h2>

            <Field label="Full Name" name="name" placeholder="Jane Smith" value={form.name} onChange={handleChange} error={errors.name} />
            <Field label="Email Address" name="email" type="email" placeholder="jane@example.com" value={form.email} onChange={handleChange} error={errors.email} />
            <Field label="Phone Number" name="phone" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={handleChange} error={errors.phone} />

            <hr className="border-gray-800" />
            <h2 className="text-xl font-bold text-white">Payment Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Card Number</label>
              <div className="relative">
                <input name="card" value={form.card} onChange={handleChange} placeholder="4242 4242 4242 4242" className={`input-field pr-12 ${errors.card ? 'border-red-500' : ''}`} />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg">💳</span>
              </div>
              {errors.card && <p className="text-red-400 text-xs mt-1">{errors.card}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Expiry Date</label>
                <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" className={`input-field ${errors.expiry ? 'border-red-500' : ''}`} />
                {errors.expiry && <p className="text-red-400 text-xs mt-1">{errors.expiry}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">CVV</label>
                <input name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" className={`input-field ${errors.cvv ? 'border-red-500' : ''}`} />
                {errors.cvv && <p className="text-red-400 text-xs mt-1">{errors.cvv}</p>}
              </div>
            </div>

            {serverError && (
              <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-400 text-sm">
                {serverError}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-danger w-full text-lg mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? 'Processing…' : `Complete Order — $${PRODUCT.price}`}
            </button>

            <TrustBadges />
          </form>
        </div>

        {/* Order Summary — right */}
        <div className="lg:col-span-2">
          <div className="card sticky top-24">
            <div className="w-full aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center mb-4">
              <span className="text-5xl">📧</span>
            </div>
            <h3 className="font-bold text-lg text-white mb-1">{PRODUCT.name}</h3>
            <p className="text-3xl font-black text-orange-400 mb-4">${PRODUCT.price} <span className="text-gray-600 text-base font-normal line-through">$297</span></p>
            <ul className="space-y-2 mb-4">
              {PRODUCT.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="text-orange-400 text-xs">✓</span> {item}
                </li>
              ))}
            </ul>
            <div className="bg-green-900/20 border border-green-800 rounded-lg px-3 py-2 text-green-400 text-xs text-center font-medium">
              💰 You save $200 today!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, type = 'text', placeholder, value, onChange, error }) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input-field ${error ? 'border-red-500' : ''}`}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}
