'use client'
import products from '@/data/products'
import ProductCard from '@/components/ProductCard'
import { useMemo, useState } from 'react'

const TELEGRAM_USER = 'Vitouhuot'

export default function ProductsPage(){
  const [q,setQ] = useState('')
  const [cat,setCat] = useState('')
  const categories = useMemo(()=>['All',...Array.from(new Set(products.map(p=>p.tag)))],[])
  const filtered = products.filter(p => {
    const hit = (p.name.toLowerCase().includes(q.toLowerCase()) || p.tag.toLowerCase().includes(q.toLowerCase()))
    const ok = (cat==='' || cat==='All') ? true : p.tag===cat
    return hit && ok
  })
  function onBuy(name: string, price: number){
    const text = encodeURIComponent(`Hello, I want to buy: ${name} ($${price.toFixed(2)})`)
    window.open(`https://t.me/${TELEGRAM_USER}?text=${text}`,'_blank')
  }
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex gap-2">
          <input placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)}
           className="px-3 py-2 rounded-xl border" style={{borderColor:'var(--line)', background:'#0b120f'}}/>
          <select value={cat} onChange={e=>setCat(e.target.value)}
           className="px-3 py-2 rounded-xl border" style={{borderColor:'var(--line)', background:'#0b120f'}}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(p => (
          <ProductCard key={p.id} {...p} onBuy={onBuy}/>
        ))}
      </div>
      {filtered.length===0 && <div className="text-center opacity-70 py-16">No products</div>}
    </main>
  )
}
