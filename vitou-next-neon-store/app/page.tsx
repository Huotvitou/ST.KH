import Link from 'next/link'
import products from '@/data/products'

export default function HomePage(){
  const hot = products.slice(0,6)
  return (
    <main className="max-w-6xl mx-auto px-4">
      <section className="grid md:grid-cols-2 gap-6 items-center py-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--green)] to-[#9cffd1]">
              Buy & Receive
            </span> Digital Items Instantly
          </h1>
          <p className="mt-2 opacity-85">Game Keys • DLCs • Gift Cards • Subscriptions • Software</p>
          <div className="flex gap-3 mt-4">
            <Link className="neon-btn" href="/products">Shop Now</Link>
            <a className="btn-ghost" href="https://t.me/Vitouhuot" target="_blank">Buy on Telegram</a>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs inline-flex px-3 py-1 rounded-full border" style={{borderColor:'var(--line)'}}>SELL</div>
              <div className="text-xl mt-2">$12.1952</div>
              <div className="text-sm opacity-70">Steam Key</div>
            </div>
            <div className="text-3xl">🎮</div>
          </div>
          <div className="h-2 my-4 rounded-full" style={{background:'linear-gradient(90deg,rgba(53,245,140,.2),transparent)'}}/>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs inline-flex px-3 py-1 rounded-full border opacity-75" style={{borderColor:'var(--line)'}}>BUY</div>
              <div className="text-xl mt-2">$66.1249</div>
              <div className="text-sm opacity-70">Gift Card</div>
            </div>
            <button className="neon-btn">Confirm</button>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Hot Items</h2>
          <Link href="/products" className="opacity-80 hover:opacity-100">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {hot.map(p => (
            <a key={p.id} href={`/products#${p.id}`} className="card overflow-hidden hover:-translate-y-0.5 transition">
              <img src={p.image} alt={p.name} className="w-full h-40 object-contain bg-[#070b09] p-4"/>
              <div className="p-3">
                <div className="text-xs inline-flex px-2 py-1 rounded-full border mb-2" style={{borderColor:'var(--line)'}}>{p.tag}</div>
                <div className="font-medium">{p.name}</div>
                <div className="opacity-90">${p.price.toFixed(2)}</div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
