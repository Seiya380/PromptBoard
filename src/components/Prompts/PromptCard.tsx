import { Prompt } from '../../types'
import { CategoryBadge, ModelBadge } from '../UI/Badge'
import { StarRating } from './StarRating'

interface Props {
  prompt: Prompt
  onEdit?: () => void
  onDelete?: () => void
  onToggleFavorite?: () => void
  onTogglePublic?: () => void
  readonly?: boolean
}

export function PromptCard({ prompt, onEdit, onDelete, onToggleFavorite, onTogglePublic, readonly }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 text-base leading-tight flex-1">{prompt.title}</h3>
        {!readonly && (
          <button
            onClick={onToggleFavorite}
            className={`text-xl flex-shrink-0 transition-transform hover:scale-110 ${prompt.is_favorite ? 'text-red-500' : 'text-gray-300'}`}
            title={prompt.is_favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          >
            ♥
          </button>
        )}
      </div>

      <p className="text-gray-600 text-sm line-clamp-3 whitespace-pre-wrap">{prompt.content}</p>

      <div className="flex flex-wrap gap-2">
        <CategoryBadge category={prompt.category} />
        {prompt.model && <ModelBadge model={prompt.model} />}
      </div>

      {prompt.rating && <StarRating value={prompt.rating} readonly />}

      {!readonly && (
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <button
            onClick={onTogglePublic}
            className={`text-xs px-2 py-1 rounded-full border transition-colors ${
              prompt.is_public
                ? 'border-green-400 text-green-700 bg-green-50 hover:bg-green-100'
                : 'border-gray-300 text-gray-500 hover:bg-gray-50'
            }`}
          >
            {prompt.is_public ? '🌍 Public' : '🔒 Privé'}
          </button>
          <div className="flex gap-2">
            <button onClick={onEdit} className="text-xs text-sky-600 hover:text-sky-800 font-medium">
              Modifier
            </button>
            <button onClick={onDelete} className="text-xs text-red-500 hover:text-red-700 font-medium">
              Supprimer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
