import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { Prompt } from '../types'

export function usePrompts(userId: string) {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)

  const fetch = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('prompts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    setPrompts(data ?? [])
    setLoading(false)
  }, [userId])

  useEffect(() => { fetch() }, [fetch])

  const createPrompt = async (values: Omit<Prompt, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    const { error } = await supabase.from('prompts').insert({ ...values, user_id: userId })
    if (!error) fetch()
    return error
  }

  const updatePrompt = async (id: string, values: Partial<Prompt>) => {
    const { error } = await supabase.from('prompts').update(values).eq('id', id)
    if (!error) fetch()
    return error
  }

  const deletePrompt = async (id: string) => {
    const { error } = await supabase.from('prompts').delete().eq('id', id)
    if (!error) fetch()
    return error
  }

  const toggleFavorite = async (prompt: Prompt) => {
    await updatePrompt(prompt.id, { is_favorite: !prompt.is_favorite })
  }

  return { prompts, loading, createPrompt, updatePrompt, deletePrompt, toggleFavorite, refetch: fetch }
}

export function usePublicPrompts() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('prompts')
      .select('*')
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setPrompts(data ?? [])
        setLoading(false)
      })
  }, [])

  return { prompts, loading }
}
