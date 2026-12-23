import { Routes, Route, Link } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Login from './pages/LoginPage'
import ProtectedRoute from './routes/ProtectedRoute'
import BrowseItems from './pages/BrowseItemsPage'
import ReportItemPage from './pages/ReportItemPage'
import MyItemsPage from './pages/MyItemsPage'
import MyClaimsPage from './pages/MyClaimsPage'
import ReceivedClaimsPage from './pages/ReceivedClaimsPage'
import ItemDetailsPage from './pages/ItemDetailsPage'
import RegisterPage from './pages/RegisterPage'

function Home() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-700">
              Smart Lost & Found Platform
            </p>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Lost something?
              <span className="block text-blue-700">
                Let's help you find it.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">
              FindIt helps people report lost belongings, discover found
              items, and reconnect owners with the things that matter to them.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/items"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Find an Item
            </Link>

            <Link
              to="/report"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Report an Item
            </Link>
          </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 md:p-10">
            <h2 className="text-lg font-semibold text-slate-900">
              How FindIt works
            </h2>

            <div className="mt-7 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">1</div>
                <div>
                  <h3 className="font-semibold text-slate-900">Report an item</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Share details about something you've lost or found.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">2</div>
                <div>
                  <h3 className="font-semibold text-slate-900">Discover possible matches</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Explore reported items and potential matches.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">3</div>
                <div>
                  <h3 className="font-semibold text-slate-900">Reconnect with the owner</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Submit a claim and follow the return process.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              What you can do
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              Everything you need to find what matters.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              From reporting a missing belonging to verifying a potential match,
              FindIt brings the lost-and-found process together in one place.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <span className="text-xl">⌕</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                Search reported items
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Browse lost and found reports to locate belongings that match
                what you're looking for.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <span className="text-xl">↔</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                Discover smart matches
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                FindIt compares item details to identify potentially matching
                lost and found reports.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <span className="text-xl">✓</span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                Manage item claims
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Submit a claim for a found item and let its owner review
                the request before it is returned.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Frequently asked questions
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              Questions about FindIt?
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Here are some answers to help you get started.
            </p>
          </div>

          <div className="mt-10 max-w-3xl divide-y divide-slate-200">
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                What is FindIt?
                <span className="text-xl text-slate-500 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                FindIt is a platform that helps people report lost and found
                belongings and discover possible matches.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                How do I report a lost or found item?
                <span className="text-xl text-slate-500 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Sign in to your account, open the Report an Item page, and
                provide the item's details.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                How does item matching work?
                <span className="text-xl text-slate-500 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                FindIt compares details such as item category, title, colour,
                and location to identify possible matches.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                How do I claim a found item?
                <span className="text-xl text-slate-500 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Sign in, open the relevant found item, and submit a claim.
                The item owner can review your request.
              </p>
            </details>
          </div>
        </div>
      </section>

    </main>
  )
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/items" element={<BrowseItems />} />
          <Route path="/report" element={<ReportItemPage />} />
          <Route path="/my-items" element={<MyItemsPage />} />
          <Route path="/items/:id" element={<ItemDetailsPage />} />
          <Route path="/my-claims" element={<MyClaimsPage />} />
        </Route>

        <Route
          path="*"
          element={<PlaceholderPage title="Page Not Found" />}
        />

        <Route
          path="/received-claims"
          element={<ReceivedClaimsPage />}
        />
      </Route>
    </Routes>
  )
}

export default App

