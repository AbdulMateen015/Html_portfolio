import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function AppLayout() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-indigo-600 text-white flex items-center justify-center font-bold">CA</div>
            <span className="font-semibold">Canada Visa Portal</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link className="text-sm text-gray-600 hover:text-gray-900" to="/">Home</Link>
            {user?.role === 'customer' && (
              <Link className="text-sm text-gray-600 hover:text-gray-900" to="/customer/visas">Visas</Link>
            )}
            {user?.role === 'recruiter' && (
              <Link className="text-sm text-gray-600 hover:text-gray-900" to="/recruiter/dashboard">Dashboard</Link>
            )}
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-xs px-2 py-1 rounded bg-indigo-50 text-indigo-700 capitalize">{user.role}</span>
                <button onClick={logout} className="text-sm text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded">Logout</button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login/customer" className="text-sm text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded">Customer Login</Link>
                <Link to="/login/recruiter" className="text-sm text-indigo-600 hover:text-indigo-800">Recruiter Login</Link>
              </div>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
