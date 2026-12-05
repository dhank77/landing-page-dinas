import { useQuery } from '@tanstack/react-query'
import { supabase } from '../config/supabase'

export function useFacilities() {
  return useQuery({
    queryKey: ['health_facilities'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('health_facilities')
        .select('*')
        .order('name', { ascending: true })
      if (error) throw error
      return data ?? []
    },
  })
}

export function useFacilitiesByType(type) {
  return useQuery({
    queryKey: ['health_facilities', type],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('health_facilities')
        .select('*')
        .eq('type', type)
        .order('name', { ascending: true })
      if (error) throw error
      return data ?? []
    },
  })
}
