import { useEffect, useState } from 'react'
import { Boxes, FileText, PackagePlus, ReceiptText, TrendingUp, Users, Plus, X, Search, Ruler, RefreshCw } from 'lucide-react'
import { addProduct, addUnit, inventorySummary, listProducts, listUnits, updateProduct } from './database'

type Product = {id:string;name:string;sku:string|null;unit:string;current_stock:number;minimum_stock:number;purchase_price_paise:number;selling_price_paise:number;category_name:string|null}
type Unit = {id:string;name:string;symbol:string}

export default function App() {
  const [products,setProducts]=useState<Product[]>([])
  const [units,setUnits]=useState<Unit[]>([])
  const [summary,setSummary]=useState({products:0,stockValue:0,lowStock:0})
  const [ready,setReady]=useState(false)
  const [error,setError]=useState('')
  const [showProduct,setShowProduct]=useState(false)
  const [editingId,setEditingId]=useState<string|null>(null)
  const [showUnit,setShowUnit]=useState(false)
  const [activeModule,setActiveModule]=useState<string|null>(null)
  const [search,setSearch]=useState('')
  const [form,setForm]=useState({name:'',sku:'',category:'',unit:'pcs',purchase:'0',selling:'0',stock:'0',minimum:'0'})
  const [unitForm,setUnitForm]=useState({name:'',symbol:''})
  const refresh=async()=>{try{const [p,u,s]=await Promise.all([listProducts(),listUnits(),inventorySummary()]);setProducts(p as Product[]);setUnits(u as Unit[]);setSummary(s);setError('');setReady(true)}catch(e){setError(e instanceof Error?e.message:'Database could not be opened');setReady(true)}}
  useEffect(()=>{void refresh()},[])
  const openEdit=(p:Product)=>{setEditingId(p.id);setForm({name:p.name,sku:p.sku??'',category:p.category_name??'',unit:p.unit,purchase:String(p.purchase_price_paise/100),selling:String(p.selling_price_paise/100),stock:String(p.current_stock),minimum:String(p.minimum_stock)});setShowProduct(true)}
  const saveProduct=async()=>{if(!form.name.trim())return;try{const data={name:form.name,sku:form.sku,category:form.category,unit:form.unit,purchase:Number(form.purchase)||0,selling:Number(form.selling)||0,stock:Number(form.stock)||0,minimum:Number(form.minimum)||0};if(editingId)await updateProduct(editingId,data);else await addProduct(data);setShowProduct(false);setEditingId(null);setForm({name:'',sku:'',category:'',unit:units[0]?.symbol??'pcs',purchase:'0',selling:'0',stock:'0',minimum:'0'});await refresh()}catch(e){setError(e instanceof Error?e.message:'Unable to save product')}}
  const saveUnit=async()=>{if(!unitForm.name.trim()||!unitForm.symbol.trim())return;try{await addUnit(unitForm.name,unitForm.symbol);setShowUnit(false);setUnitForm({name:'',symbol:''});await refresh()}catch(e){setError(e instanceof Error?e.message:'Unable to save unit')}}
  const filtered=products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())||(p.sku??'').toLowerCase().includes(search.toLowerCase()))
  const modules=[{title:'New bill',detail:'Create invoice and deduct stock',icon:ReceiptText},{title:'Quotation',detail:'Prepare and share a price quote',icon:FileText},{title:'Stock in',detail:'Record goods received',icon:PackagePlus},{title:'Inventory',detail:'Products and stock history',icon:Boxes},{title:'Customers',detail:'Customer details and balances',icon:Users},{title:'Reports',detail:'Sales, purchases and stock',icon:TrendingUp}]
  return <main className="shell">
    <header className="topbar"><div className="brand-mark" aria-label="STR logo"><svg viewBox="0 0 120 72" role="img" aria-hidden="true"><path d="M12 53 24 17h18l-7 22h18l-5 14H12Zm42 0 12-36h17l-4 12h15l-4 12H75l-4 12H54Zm34 0 12-36h17L105 53H88Z" fill="currentColor"/><path d="M97 9c12 7 17 17 14 29-2 9-8 16-18 20l4-13c5-5 6-11 3-17-2-5-5-8-10-10l7-9Z" fill="#F5B52E"/></svg></div><div><p className="eyebrow">BUSINESS WORKSPACE</p><h1>STR ENTERPRISES</h1></div><span className="offline"><i/> Offline-first</span></header>
    <section className="welcome"><p className="eyebrow">YOUR BUSINESS, IN CONTROL</p><h2>Good day.</h2><p>Billing, quotations and inventory — all in one place.</p></section>
    <section className="summary-grid"><article className="summary-card dark"><span>Products in inventory</span><strong>{ready?summary.products:'—'}</strong><small>Active product records</small></article><article className="summary-card"><span>Low stock items</span><strong>{ready?summary.lowStock:'—'}</strong><small>At or below minimum level</small></article></section>
    {error&&<div className="notice">{error}</div>}
    <div className="section-heading"><div><p className="eyebrow">QUICK ACCESS</p><h2>Manage your business</h2></div></div>
    <section className="module-grid">{modules.map(({title,detail,icon:Icon})=><button className="module-card" key={title} type="button" onClick={()=>title==='Inventory'?document.getElementById('inventory')?.scrollIntoView({behavior:'smooth'}):setActiveModule(title)}><span className="module-icon"><Icon size={21}/></span><strong>{title}</strong><small>{detail}</small></button>)}</section>
    <section className="inventory" id="inventory"><div className="inventory-head"><div><p className="eyebrow">PRODUCT CATALOGUE</p><h2>Inventory</h2></div><button className="primary-btn" onClick={()=>{setEditingId(null);setForm({name:'',sku:'',category:'Packaging',unit:units[0]?.symbol??'pcs',purchase:'0',selling:'0',stock:'0',minimum:'0'});setShowProduct(true)}}><Plus size={16}/> Add product</button></div>
      <label className="search"><Search size={17}/><input placeholder="Search product or SKU" value={search} onChange={e=>setSearch(e.target.value)}/></label>
      {!ready?<p className="empty">Opening local database…</p>:!filtered.length?<p className="empty">No products yet. Add your first product to begin.</p>:<div className="product-list">{filtered.map(p=><article className="product-row" key={p.id} onClick={()=>openEdit(p)} role="button" tabIndex={0}><div className="product-symbol"><Boxes size={19}/></div><div className="product-info"><strong>{p.name}</strong><small>{p.sku||p.category_name||'No SKU'} · ₹{(p.selling_price_paise/100).toFixed(2)}</small></div><div className="stock-count"><strong>{p.current_stock}</strong><small>{p.unit}</small></div></article>)}</div>}
    </section>
    <footer>STR ENTERPRISES <span>•</span> Your records stay on this device <button className="text-btn" onClick={()=>void refresh()}><RefreshCw size={13}/> Refresh</button></footer>
    {activeModule&&<div className="modal-backdrop"><section className="modal small-modal"><div className="modal-head"><div><p className="eyebrow">STR ENTERPRISES</p><h2>{activeModule}</h2></div><button className="icon-btn" onClick={()=>setActiveModule(null)}><X/></button></div><p className="module-placeholder-copy">This section is not available yet. The dashboard shortcut is now active, but this workflow still needs to be built before it can save or manage records.</p><button className="primary-btn full" onClick={()=>setActiveModule(null)}>Got it</button></section></div>}
    {showProduct&&<div className="modal-backdrop"><section className="modal"><div className="modal-head"><div><p className="eyebrow">PRODUCT CATALOGUE</p><h2>{editingId?'Edit product':'Add product'}</h2></div><button className="icon-btn" onClick={()=>setShowProduct(false)}><X/></button></div>
      <label>Product name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter product name"/></label>
      <label>SKU / Product code<input value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})} placeholder="Optional"/></label>
      <label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="e.g. Packaging"/></label>
      <label>Unit<div className="unit-select"><select value={form.unit} onChange={e=>setForm({...form,unit:e.target.value})}>{units.map(u=><option key={u.id} value={u.symbol}>{u.name} ({u.symbol})</option>)}</select><button className="secondary-btn" onClick={()=>setShowUnit(true)}><Ruler size={15}/> Add unit</button></div></label>
      <div className="form-grid"><label>Purchase price (₹)<input type="number" min="0" value={form.purchase} onChange={e=>setForm({...form,purchase:e.target.value})}/></label><label>Selling price (₹)<input type="number" min="0" value={form.selling} onChange={e=>setForm({...form,selling:e.target.value})}/></label>{!editingId&&<label>Opening stock<input type="number" min="0" step="any" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></label>}<label>Low-stock alert at<input type="number" min="0" step="any" value={form.minimum} onChange={e=>setForm({...form,minimum:e.target.value})}/></label></div>
      <button className="primary-btn full" onClick={()=>void saveProduct()} disabled={!form.name.trim()}>{editingId?'Save changes':'Save product'}</button>
    </section></div>}
    {showUnit&&<div className="modal-backdrop top"><section className="modal small-modal"><div className="modal-head"><div><p className="eyebrow">CUSTOM MEASUREMENT</p><h2>Add unit</h2></div><button className="icon-btn" onClick={()=>setShowUnit(false)}><X/></button></div><label>Unit name<input value={unitForm.name} onChange={e=>setUnitForm({...unitForm,name:e.target.value})} placeholder="e.g. Crates"/></label><label>Short symbol<input value={unitForm.symbol} onChange={e=>setUnitForm({...unitForm,symbol:e.target.value})} placeholder="e.g. crate"/></label><button className="primary-btn full" onClick={()=>void saveUnit()} disabled={!unitForm.name.trim()||!unitForm.symbol.trim()}>Save unit</button></section></div>}
  </main>
}
