const isProd = import.meta.env.PROD;

export function trackPurchase({ orderId, value = 97, currency = 'USD' }) {
  if (!isProd) return;

  if (typeof fbq === 'function') {
    fbq('track', 'Purchase', { value, currency });
  }

  if (typeof gtag === 'function') {
    gtag('event', 'purchase', {
      transaction_id: orderId,
      value,
      currency,
      items: [{ item_name: 'ConvertKit Pro', price: value, quantity: 1 }],
    });
  }
}

export function trackPageView(pageName) {
  if (!isProd) return;
  if (typeof gtag === 'function') {
    gtag('event', 'page_view', { page_title: pageName });
  }
  if (typeof fbq === 'function') {
    fbq('track', 'PageView');
  }
}
