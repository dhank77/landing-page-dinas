import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../config/supabase'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const { data: auth } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
    return () => auth.subscription.unsubscribe()
  }, [])

  const signIn = useCallback(async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error }
  }, [])

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  }, [])

  return { user, loading, signIn, signOut }
}

export function useSubmitComplaint() {
  const submit = async (complaint) => {
    const { data, error } = await supabase.from('complaints').insert([complaint]).select().single()
    return { data, error }
  }
  return { submitComplaint: submit }
}
