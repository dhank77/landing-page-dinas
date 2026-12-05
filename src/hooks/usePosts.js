import { useQuery } from '@tanstack/react-query'
import { supabase } from '../config/supabase'

export function usePosts({ published = true, limit = 10, categorySlug } = {}) {
  return useQuery({
    queryKey: ['posts', { published, limit, categorySlug }],
    queryFn: async () => {
      let q = supabase
        .from('posts')
        .select(`
          *,
          categories (name, slug)
        `)
        .order('created_at', { ascending: false })
        .limit(limit)

      if (published) q = q.eq('is_published', true)
      if (categorySlug) {
        q = q.eq('categories.slug', categorySlug)
      }

      const { data, error } = await q
      if (error) throw error
      return data ?? []
    },
  })
}

export function usePostBySlug(slug) {
  return useQuery({
    queryKey: ['post', slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          categories (name, slug)
        `)
        .eq('slug', slug)
        .eq('is_published', true)
        .single()
      if (error) throw error
      return data
    },
  })
}

export function useIncrementViews(id) {
  const mutate = async () => {
    await supabase.rpc('increment_post_views', { post_id: id })
  }
  return { incrementViews: mutate }
}
