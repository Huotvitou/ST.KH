'use client'
import { useState } from 'react'

export default function LoginPage(){
  const [user,setUser]=useState('')
  const [pass,setPass]=useState('')
  function submit(e: any){
    e.preventDefault()
    if(user==='admin' && pass==='12345'){
      alert('Logged in! (Demo UI only)')
    }else{
      alert('Incorrect username or password')
    }
  }
  return (
    <main className="min-h-[70vh] grid place-items-center px-4">
      <form onSubmit={submit} className="card w-full max-w-md p-6">
        <h1 className="text-xl font-bold text-center mb-4">Admin Login</h1>
        <input className="w-full px-3 py-2 rounded-xl border mb-2" style={{borderColor:'var(--line)', background:'#0b120f'}} placeholder="Username" value={user} onChange={e=>setUser(e.target.value)}/>
        <input className="w-full px-3 py-2 rounded-xl border mb-3" style={{borderColor:'var(--line)', background:'#0b120f'}} placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)}/>
        <button className="neon-btn w-full">Sign in</button>
        <div className="text-center mt-3"><a href="/" className="opacity-80 hover:opacity-100">← Back to Home</a></div>
      </form>
    </main>
  )
}
