import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Your pathway to Canada</h1>
        <p className="mt-3 text-gray-600">Apply for the right Canadian immigration program, track your progress, and collaborate with recruiters.</p>
        <div className="mt-6 flex gap-3">
           <Link className="px-5 py-3 rounded bg-indigo-600 text-white hover:bg-indigo-700" to="/login/customer">Customer Portal</Link>
           <Link className="px-5 py-3 rounded border border-gray-300 text-gray-800 hover:bg-gray-50" to="/login/recruiter">Recruiter Portal</Link>
        </div>
      </div>
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="grid grid-cols-2 gap-4">
           <div className="rounded-lg bg-indigo-50 p-4">
             <div className="text-sm font-medium text-indigo-700">Express Entry</div>
             <div className="text-xs text-indigo-700/70 mt-1">Skilled worker programs</div>
           </div>
           <div className="rounded-lg bg-rose-50 p-4">
             <div className="text-sm font-medium text-rose-700">PNP</div>
             <div className="text-xs text-rose-700/70 mt-1">Provincial Nominees</div>
           </div>
           <div className="rounded-lg bg-emerald-50 p-4">
             <div className="text-sm font-medium text-emerald-700">Study Permit</div>
             <div className="text-xs text-emerald-700/70 mt-1">Students</div>
           </div>
           <div className="rounded-lg bg-amber-50 p-4">
             <div className="text-sm font-medium text-amber-700">Work Permit</div>
             <div className="text-xs text-amber-700/70 mt-1">Foreign workers</div>
           </div>
        </div>
      </div>
    </div>
  )
}
