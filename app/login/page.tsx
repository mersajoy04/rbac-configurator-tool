'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) return setMessage(error.message)
    setMessage('Check your email for the magic link')
  }

  return (
    <div className="p-4">
      <form onSubmit={handleLogin}>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="border p-2 rounded w-full mb-2"
        />
        <button type="submit" className="bg-black text-white px-4 py-2 rounded">
          Login with Magic Link
        </button>
      </form>
      <p className="mt-2 text-sm text-red-500">{message}</p>
    </div>
  )
}
