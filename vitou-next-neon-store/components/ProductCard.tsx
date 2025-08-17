'use client'
type Props = {
  id: number
  name: string
  price: number
  tag: string
  image: string
  onBuy: (name: string, price: number) => void
}
export default function ProductCard({id,name,price,tag,image,onBuy}: Props){
  return (
    <article id={String(id)} className="card hover:-translate-y-0.5 transition overflow-hidden flex flex-col">
      <img src={image} alt={name} className="w-full h-40 object-contain bg-[#070b09] p-4"/>
      <div className="p-3 flex-1 flex flex-col gap-2">
        <span className="text-xs inline-flex px-2 py-1 rounded-full border w-min" style={{borderColor:'var(--line)'}}>{tag}</span>
        <h3 className="text-sm font-medium leading-tight">{name}</h3>
        <div className="opacity-90">${price.toFixed(2)}</div>
        <button className="neon-btn mt-auto" onClick={()=>onBuy(name,price)}>Buy on Telegram</button>
      </div>
    </article>
  )
}
