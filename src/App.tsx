import { Boxes, FileText, PackagePlus, ReceiptText, TrendingUp, Users } from 'lucide-react'

const modules = [
  { title: 'New bill', detail: 'Create an invoice and deduct stock', icon: ReceiptText },
  { title: 'Quotation', detail: 'Prepare and share a price quote', icon: FileText },
  { title: 'Stock in', detail: 'Record goods received from suppliers', icon: PackagePlus },
  { title: 'Inventory', detail: 'Products, quantities and stock history', icon: Boxes },
  { title: 'Customers', detail: 'Customer details and balances', icon: Users },
  { title: 'Reports', detail: 'Sales, purchases and stock summary', icon: TrendingUp },
]

export default function App() {
  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark">S</div>
        <div>
          <p className="eyebrow">BUSINESS WORKSPACE</p>
          <h1>STR Manager</h1>
        </div>
        <span className="offline"><i /> Offline ready</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">YOUR BUSINESS, IN CONTROL</p>
        <h2>Good day.</h2>
        <p>Billing, quotations and inventory — all in one place.</p>
      </section>

      <section className="summary-grid" aria-label="Business overview">
        <article className="summary-card dark">
          <span>Today's sales</span>
          <strong>₹0.00</strong>
          <small>Sales summary will appear here</small>
        </article>
        <article className="summary-card">
          <span>Low stock items</span>
          <strong>0</strong>
          <small>Products needing attention</small>
        </article>
      </section>

      <div className="section-heading">
        <div><p className="eyebrow">QUICK ACCESS</p><h2>Manage your business</h2></div>
      </div>
      <section className="module-grid">
        {modules.map(({ title, detail, icon: Icon }) => (
          <button className="module-card" key={title} type="button">
            <span className="module-icon"><Icon size={21} strokeWidth={1.8} /></span>
            <strong>{title}</strong>
            <small>{detail}</small>
          </button>
        ))}
      </section>
      <footer>STR Business Manager <span>•</span> Your records stay on this device</footer>
    </main>
  )
}
