const categoryColors: Record<string, string> = {
  Code:       'bg-blue-100 text-blue-700',
  Rédaction:  'bg-green-100 text-green-700',
  Image:      'bg-purple-100 text-purple-700',
  Autre:      'bg-gray-100 text-gray-600',
}

const modelColors: Record<string, string> = {
  Cursor:   'bg-slate-100 text-slate-700',
  Lovable:  'bg-pink-100 text-pink-700',
  ChatGPT:  'bg-teal-100 text-teal-700',
  Claude:   'bg-orange-100 text-orange-700',
  Gemini:   'bg-indigo-100 text-indigo-700',
  Autre:    'bg-gray-100 text-gray-600',
}

export function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[category] ?? categoryColors.Autre}`}>
      {category}
    </span>
  )
}

export function ModelBadge({ model }: { model: string }) {
  return (
    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${modelColors[model] ?? modelColors.Autre}`}>
      🤖 {model}
    </span>
  )
}
