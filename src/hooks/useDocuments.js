import { useQuery } from '@tanstack/react-query'
import { supabase } from '../config/supabase'

export function useDocuments() {
  return useQuery({
    queryKey: ['documents'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .order('published_year', { ascending: false })
      if (error) throw error
      return data ?? []
    },
  })
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase.from('categories').select('*').order('name', { ascending: true })
      if (error) throw error
      return data ?? []
    },
  })
}
