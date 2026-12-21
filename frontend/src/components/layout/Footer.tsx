
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-8">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              FindIt<span className="text-blue-600">.</span>
            </Link>

            <p className="mt-2 text-sm text-slate-500">
              A smarter way to reconnect people with their belongings.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <Link to="/items" className="hover:text-blue-700">
              Browse Items
            </Link>

            <Link to="/#features" className="hover:text-blue-700">
              Features
            </Link>

            <Link to="/#faq" className="hover:text-blue-700">
              FAQ
            </Link>

            <Link to="/report" className="hover:text-blue-700">
              Report an Item
            </Link>

            <Link
              to="/login"
              className="font-semibold text-slate-900 hover:text-blue-700"
            >
              Sign in
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-5">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} FindIt. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
