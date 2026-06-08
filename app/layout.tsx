import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceMatch — Catch Billing Errors on Every Delivery',
  description: 'OCR food delivery receipts and match them to vendor invoices automatically. Catch overcharges and billing errors before they cost you.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d80e1346-6bab-4cff-95fd-9298aa272704"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
