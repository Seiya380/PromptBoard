import { useState } from 'react'
import { usePublicPrompts } from '../hooks/usePrompts'
import { PromptCard } from '../components/Prompts/PromptCard'
import { EmptyState } from '../components/UI/EmptyState'
import { Category } from '../types'

type Filter = 'all' | Category

export function GalleryPage() {
  const { prompts, loading } = usePublicPrompts()
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const visible = prompts.filter(p => {
    const matchCat = filter === 'all' || p.category === filter
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.content.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: 'Tous' },
    { key: 'Code', label: 'Code' },
    { key: 'Rédaction', label: 'Rédaction' },
    { key: 'Image', label: 'Image' },
    { key: 'Autre', label: 'Autre' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Galerie publique</h1>
        <p className="text-sm text-gray-500 mt-1">Les meilleurs prompts partagés par la communauté</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un prompt..."
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <div className="flex flex-wrap gap-2">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 text-sm rounded-full font-medium transition-colors ${
                filter === key
                  ? 'bg-sky-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Chargement...</div>
      ) : visible.length === 0 ? (
        <EmptyState message="Aucun prompt public pour l'instant." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map(p => <PromptCard key={p.id} prompt={p} readonly />)}
        </div>
      )}
    </div>
  )
}
