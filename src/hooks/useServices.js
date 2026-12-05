import { useQuery } from '@tanstack/react-query'
import { supabase } from '../config/supabase'

export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('order_index', { ascending: true })
      if (error) throw error
      return data ?? []
    },
  })
}

export function useServiceBySlug(slug) {
  return useQuery({
    queryKey: ['service', slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('slug', slug)
        .single()
      if (error) throw error
      return data
    },
  })
}
