'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createPagesBrowserClient } from '@supabase/auth-helpers-nextjs'
import type { Session } from '@supabase/supabase-js'

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<Session | null>(null)
  const supabase = createPagesBrowserClient()
  const router = useRouter()

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        router.push('/login') // ⛔ Redirect if not logged in
      } else {
        setSession(session)
        setLoading(false)
      }
    }

    checkSession()
  }, [])

  if (loading) return <p>Loading...</p>

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Dashboard</h1>
      <p>Your email: {session?.user?.email}</p>
    </div>
  )
}
