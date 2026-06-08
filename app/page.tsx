export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Restaurant Owners
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Overpaying Your{' '}
          <span className="text-[#58a6ff]">Food Vendors</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload delivery receipts and let InvoiceMatch automatically compare them to vendor invoices — catching overcharges, missing credits, and billing errors in seconds.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: '94%', label: 'of restaurants find billing errors within the first week' },
            { stat: '$340', label: 'average monthly savings per location' },
            { stat: '< 30s', label: 'to scan and match a receipt with OCR' },
          ].map((item) => (
            <div key={item.stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-3xl font-bold text-[#58a6ff] mb-1">{item.stat}</div>
              <div className="text-sm text-[#8b949e]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">per month, per location</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited receipt uploads',
              'Automatic OCR scanning (Tesseract.js)',
              'Invoice-to-receipt matching engine',
              'Discrepancy alerts & reports',
              'Multi-vendor management',
              'Multi-location support',
              'CSV export for accounting',
              'Email support',
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors text-center"
          >
            Get Started Free
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">14-day free trial. No credit card needed.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the receipt scanning work?',
              a: 'We use Tesseract.js to run OCR directly in your browser — no receipt data is sent to a third-party OCR service. The extracted text is then parsed and matched against your uploaded vendor invoices.',
            },
            {
              q: 'What types of discrepancies does it catch?',
              a: 'InvoiceMatch flags price differences, quantity mismatches, missing line items, duplicate charges, and credits that were promised but never applied.',
            },
            {
              q: 'Can I use this across multiple restaurant locations?',
              a: 'Yes. Each location is billed at $19/mo and gets its own vendor list, receipt history, and discrepancy dashboard. You can manage all locations from a single account.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} InvoiceMatch. Built for restaurant operators.
      </footer>
    </main>
  )
}
