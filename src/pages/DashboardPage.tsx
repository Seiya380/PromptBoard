import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { usePrompts } from '../hooks/usePrompts'
import { PromptCard } from '../components/Prompts/PromptCard'
import { PromptForm } from '../components/Prompts/PromptForm'
import { EmptyState } from '../components/UI/EmptyState'
import { Prompt, Category } from '../types'

type Filter = 'all' | 'favorites' | Category

export function DashboardPage() {
  const { user } = useAuth()
  const { prompts, loading, createPrompt, updatePrompt, deletePrompt, toggleFavorite } = usePrompts(user!.id)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Prompt | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [submitting, setSubmitting] = useState(false)

  const filtered = prompts.filter(p => {
    if (filter === 'favorites') return p.is_favorite
    if (filter === 'all') return true
    return p.category === filter
  })

  const handleCreate = async (values: Omit<Prompt, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    setSubmitting(true)
    await createPrompt(values)
    setSubmitting(false)
    setShowForm(false)
  }

  const handleUpdate = async (values: Omit<Prompt, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    if (!editing) return
    setSubmitting(true)
    await updatePrompt(editing.id, values)
    setSubmitting(false)
    setEditing(null)
  }

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: 'Tous' },
    { key: 'favorites', label: '♥ Favoris' },
    { key: 'Code', label: 'Code' },
    { key: 'Rédaction', label: 'Rédaction' },
    { key: 'Image', label: 'Image' },
    { key: 'Autre', label: 'Autre' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes prompts</h1>
          <p className="text-sm text-gray-500">{prompts.length} prompt{prompts.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditing(null) }}
          className="px-5 py-2.5 bg-sky-600 text-white font-semibold text-sm rounded-xl hover:bg-sky-700 transition-colors"
        >
          + Nouveau prompt
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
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

      {/* Form modal */}
      {(showForm || editing) && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              {editing ? 'Modifier le prompt' : 'Nouveau prompt'}
            </h2>
            <PromptForm
              initial={editing ?? undefined}
              onSubmit={editing ? handleUpdate : handleCreate}
              onCancel={() => { setShowForm(false); setEditing(null) }}
              loading={submitting}
            />
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">Chargement...</div>
      ) : filtered.length === 0 ? (
        <EmptyState message={filter === 'all' ? 'Aucun prompt pour l\'instant. Crées-en un !' : 'Aucun prompt dans ce filtre.'} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(p => (
            <PromptCard
              key={p.id}
              prompt={p}
              onEdit={() => { setEditing(p); setShowForm(false) }}
              onDelete={() => { if (confirm('Supprimer ce prompt ?')) deletePrompt(p.id) }}
              onToggleFavorite={() => toggleFavorite(p)}
              onTogglePublic={() => updatePrompt(p.id, { is_public: !p.is_public })}
            />
          ))}
        </div>
      )}
    </div>
  )
}
