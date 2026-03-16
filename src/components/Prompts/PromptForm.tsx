import { useState } from 'react'
import { Prompt, Category, AiModel } from '../../types'
import { StarRating } from './StarRating'

const CATEGORIES: Category[] = ['Code', 'Rédaction', 'Image', 'Autre']
const MODELS: AiModel[] = ['Cursor', 'Lovable', 'ChatGPT', 'Claude', 'Gemini', 'Autre']

type FormValues = Omit<Prompt, 'id' | 'user_id' | 'created_at' | 'updated_at'>

interface Props {
  initial?: Partial<FormValues>
  onSubmit: (values: FormValues) => Promise<void>
  onCancel: () => void
  loading?: boolean
}

export function PromptForm({ initial, onSubmit, onCancel, loading }: Props) {
  const [values, setValues] = useState<FormValues>({
    title: initial?.title ?? '',
    content: initial?.content ?? '',
    category: initial?.category ?? 'Autre',
    model: initial?.model ?? null,
    rating: initial?.rating ?? null,
    is_favorite: initial?.is_favorite ?? false,
    is_public: initial?.is_public ?? false,
  })

  const set = (k: keyof FormValues, v: unknown) => setValues(prev => ({ ...prev, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
        <input
          required
          value={values.title}
          onChange={e => set('title', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          placeholder="Ex: Rédige un email professionnel"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Contenu du prompt *</label>
        <textarea
          required
          rows={5}
          value={values.content}
          onChange={e => set('content', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 resize-vertical"
          placeholder="Écris le prompt complet ici..."
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
          <select
            value={values.category}
            onChange={e => set('category', e.target.value as Category)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Outil IA</label>
          <select
            value={values.model ?? ''}
            onChange={e => set('model', e.target.value || null)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="">— Aucun —</option>
            {MODELS.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
        <StarRating value={values.rating} onChange={v => set('rating', v)} />
      </div>

      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={values.is_favorite}
            onChange={e => set('is_favorite', e.target.checked)}
            className="w-4 h-4 accent-sky-600"
          />
          Favori
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={values.is_public}
            onChange={e => set('is_public', e.target.checked)}
            className="w-4 h-4 accent-sky-600"
          />
          Public (visible dans la galerie)
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg">
          Annuler
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 text-sm font-semibold bg-sky-600 text-white rounded-lg hover:bg-sky-700 disabled:opacity-50"
        >
          {loading ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </div>
    </form>
  )
}
