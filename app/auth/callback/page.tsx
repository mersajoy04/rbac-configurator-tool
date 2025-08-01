'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '@/lib/supabaseClient'

export default function AuthCallbackPage() {
  const router = useRouter()

  useEffect(() => {
    const handleRedirect = async () => {
      const hash = window.location.hash
      const queryString = new URLSearchParams(hash.substring(1))
      const access_token = queryString.get('access_token')
      const refresh_token = queryString.get('refresh_token')

      if (access_token && refresh_token) {
        const { data, error } = await supabase.auth.setSession({
          access_token,
          refresh_token,
        })

        if (error) {
          console.error('Error setting session:', error.message)
        } else {
          router.replace('/permissions') // or any protected route
        }
      } else {
        console.error('Missing tokens in URL hash')
      }
    }

    handleRedirect()
  }, [router])

  return <p>Signing you in...</p>
}
