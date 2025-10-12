import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function LoginRecruiter() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = (e) => { e.preventDefault(); login('recruiter', email) }

  return (
    <div className="max-w-md mx-auto bg-white border rounded-xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Recruiter Login</h2>
      <form className="mt-4 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="block text-sm text-gray-700">Email</label>
          <input className="mt-1 w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm text-gray-700">Password</label>
          <input className="mt-1 w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500" type="password" required value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button type="submit" className="w-full rounded bg-indigo-600 text-white py-2 hover:bg-indigo-700">Sign in</button>
      </form>
    </div>
  )
}
