
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-slate-900'
        : 'text-slate-600 hover:text-blue-700'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900">
          FindIt<span className="text-blue-600">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/items" className={navLinkClass}>
            Browse Items
          </NavLink>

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

          <NavLink to="/report" className={navLinkClass}>
            Report an Item
          </NavLink>

          <NavLink to="/my-claims" className={navLinkClass}>
            My Claims
          </NavLink>

          <NavLink to="/received-claims" className={navLinkClass}>
            Received Claims
          </NavLink>
        </div>

        <Link
          to="/login"
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-50"
        >
          Sign in
        </Link>
      </nav>
    </header>
  )
}

export default Navbar
