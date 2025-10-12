import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const QUESTION_BANK = {
  'express-entry': [
    { id: 'age', label: 'Age', type: 'number', required: true },
    { id: 'education', label: 'Highest Education', type: 'select', options: ['High School', 'Diploma', 'Bachelor', 'Master', 'PhD'], required: true },
    { id: 'ielts', label: 'IELTS Overall', type: 'number', step: '0.5', required: true },
    { id: 'experience', label: 'Years of Skilled Work Experience', type: 'number', required: true },
  ],
  'pnp': [
    { id: 'province', label: 'Preferred Province', type: 'select', options: ['Ontario', 'BC', 'Alberta', 'Saskatchewan', 'Manitoba', 'Quebec'] },
    { id: 'noc', label: 'NOC Job Code', type: 'text', required: true },
  ],
  'study-permit': [
    { id: 'institution', label: 'Designated Learning Institution (DLI)', type: 'text', required: true },
    { id: 'program', label: 'Program of Study', type: 'text', required: true },
    { id: 'funds', label: 'Proof of Funds (CAD)', type: 'number', required: true },
  ],
  'work-permit': [
    { id: 'employer', label: 'Employer Name (if any)', type: 'text' },
    { id: 'lmia', label: 'LMIA Status', type: 'select', options: ['Approved', 'Pending', 'Not Required'] },
  ],
  'visitor-visa': [
    { id: 'purpose', label: 'Purpose of Visit', type: 'select', options: ['Tourism', 'Business', 'Family'], required: true },
    { id: 'duration', label: 'Intended Duration (days)', type: 'number', required: true },
  ],
}

export default function Questionnaire() {
  const { visaType } = useParams()
  const navigate = useNavigate()

  const questions = useMemo(() => QUESTION_BANK[visaType] ?? [], [visaType])
  const [answers, setAnswers] = useState({})

  const onChange = (id, value) => setAnswers(prev => ({ ...prev, [id]: value }))

  const onNext = (e) => {
    e.preventDefault()
    // In a real app we would persist answers here
    navigate(`/customer/visa/${visaType}/upload`, { state: { answers } })
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold capitalize">{visaType.replace('-', ' ')} Questionnaire</h2>
      <form className="mt-6 space-y-4" onSubmit={onNext}>
        {questions.map(q => (
          <div key={q.id}>
            <label className="block text-sm text-gray-700">{q.label}</label>
            {q.type === 'select' ? (
              <select className="mt-1 w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500" required={q.required} value={answers[q.id] ?? ''} onChange={e=>onChange(q.id, e.target.value)}>
                <option value="" disabled>Select</option>
                {q.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            ) : (
              <input className="mt-1 w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500" type={q.type} step={q.step} required={q.required} value={answers[q.id] ?? ''} onChange={e=>onChange(q.id, e.target.value)} />
            )}
          </div>
        ))}
        <div className="pt-2">
          <button className="rounded bg-indigo-600 text-white px-5 py-2 hover:bg-indigo-700">Continue to Uploads</button>
        </div>
      </form>
    </div>
  )
}
