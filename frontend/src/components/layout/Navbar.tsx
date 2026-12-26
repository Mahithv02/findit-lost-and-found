
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-slate-900'
        : 'text-slate-600 hover:text-blue-700'
    }`

  const handleLogout = () => {
    logout()
    navigate('/login', {
    state: { logoutSuccess: true },
})
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900">
          FindIt<span className="text-blue-600">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {isAuthenticated ? (
            <>
              <NavLink to="/items" className={navLinkClass}>
                Browse Items
              </NavLink>

              <NavLink to="/report" className={navLinkClass}>
                Report an Item
              </NavLink>

              <NavLink to="/my-items" className={navLinkClass}>
                My Items
              </NavLink>

              <NavLink to="/my-claims" className={navLinkClass}>
                My Claims
              </NavLink>

              <NavLink to="/received-claims" className={navLinkClass}>
                Received Claims
              </NavLink>
            </>
          ) : (
            <>
              <Link
                to="/#features"
                className="text-sm font-medium text-slate-600 hover:text-blue-700"
              >
                Features
              </Link>

              <Link
                to="/#faq"
                className="text-sm font-medium text-slate-600 hover:text-blue-700"
              >
                FAQ
              </Link>
            </>
          )}
        </div>

        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <span className="hidden text-sm font-medium text-slate-700 lg:inline">
              Hi, {user?.name}
            </span>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-50"
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Sign up
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
