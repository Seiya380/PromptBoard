import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

export function Header() {
  const { user, signOut } = useAuth()
  const location = useLocation()

  const nav = [
    { to: '/dashboard', label: 'Mes prompts' },
    { to: '/gallery', label: 'Galerie' },
  ]

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-sky-700">
          <span>🤖</span>
          <span>PromptBoard</span>
        </Link>

        {user && (
          <nav className="flex items-center gap-1">
            {nav.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                  location.pathname === to
                    ? 'bg-sky-100 text-sky-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}

        {user && (
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 hidden sm:block truncate max-w-[160px]">{user.email}</span>
            <button
              onClick={signOut}
              className="text-sm text-gray-600 hover:text-red-600 font-medium transition-colors"
            >
              Déconnexion
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
