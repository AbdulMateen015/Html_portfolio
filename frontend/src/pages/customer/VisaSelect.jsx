import { useNavigate } from 'react-router-dom'

const VISA_OPTIONS = [
  { id: 'express-entry', name: 'Express Entry', desc: 'Skilled Worker Programs', color: 'bg-indigo-50 text-indigo-700' },
  { id: 'pnp', name: 'Provincial Nominee Program', desc: 'PNP Streams', color: 'bg-rose-50 text-rose-700' },
  { id: 'study-permit', name: 'Study Permit', desc: 'Students', color: 'bg-emerald-50 text-emerald-700' },
  { id: 'work-permit', name: 'Work Permit', desc: 'Foreign Workers', color: 'bg-amber-50 text-amber-700' },
  { id: 'visitor-visa', name: 'Visitor Visa', desc: 'Temporary Residents', color: 'bg-sky-50 text-sky-700' },
]

export default function VisaSelect() {
  const navigate = useNavigate()
  return (
    <div>
      <h2 className="text-2xl font-semibold">Select a visa to apply</h2>
      <p className="text-gray-600 mt-1">Choose the program that fits your situation.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {VISA_OPTIONS.map(v => (
          <button key={v.id} onClick={() => navigate(`/customer/visa/${v.id}/questionnaire`)} className="text-left">
            <div className={`rounded-xl border bg-white p-5 hover:shadow-md transition`}> 
              <div className={`inline-block rounded px-2 py-1 text-xs ${v.color}`}>{v.name}</div>
              <div className="mt-2 text-sm text-gray-600">{v.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
