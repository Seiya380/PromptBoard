export type Category = 'Code' | 'Rédaction' | 'Image' | 'Autre'
export type AiModel = 'Cursor' | 'Lovable' | 'ChatGPT' | 'Claude' | 'Gemini' | 'Autre'

export interface Prompt {
  id: string
  user_id: string
  title: string
  content: string
  category: Category
  model: AiModel | null
  rating: number | null
  is_favorite: boolean
  is_public: boolean
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  email: string | null
  created_at: string
}
