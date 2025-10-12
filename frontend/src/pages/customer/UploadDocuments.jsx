import { useLocation, useParams } from 'react-router-dom'
import { useState } from 'react'

const REQUIRED_DOCS_BY_VISA = {
  'express-entry': ['Passport', 'IELTS TRF', 'ECA Report', 'Work Experience Letters'],
  'pnp': ['Passport', 'NOC Proof', 'Job Offer (if any)'],
  'study-permit': ['Passport', 'LOA', 'Proof of Funds', 'SOP'],
  'work-permit': ['Passport', 'LMIA Document (if applicable)', 'Job Offer'],
  'visitor-visa': ['Passport', 'Travel Itinerary', 'Proof of Funds'],
}

export default function UploadDocuments() {
  const { visaType } = useParams()
  const { state } = useLocation()
  const [files, setFiles] = useState({})

  const requiredDocs = REQUIRED_DOCS_BY_VISA[visaType] ?? []

  const onFileChange = (docName, fileList) => {
    setFiles(prev => ({ ...prev, [docName]: Array.from(fileList) }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    alert('Files staged for upload (demo). You can now submit application.')
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold capitalize">Upload Documents - {visaType.replace('-', ' ')}</h2>
      <p className="text-sm text-gray-600 mt-1">Provide clear scans. Supported types: PDF, JPG, PNG.</p>
      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        {requiredDocs.map(doc => (
          <div key={doc} className="bg-white border rounded-xl p-4">
            <div className="font-medium">{doc}</div>
            <input className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:rounded file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-indigo-700 hover:file:bg-indigo-100" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e)=>onFileChange(doc, e.target.files)} />
            {files[doc]?.length ? (
              <ul className="mt-2 text-xs text-gray-600 list-disc pl-5">
                {files[doc].map((f,i)=>(<li key={i}>{f.name} - {(f.size/1024).toFixed(1)} KB</li>))}
              </ul>
            ) : null}
          </div>
        ))}
        <button className="rounded bg-indigo-600 text-white px-5 py-2 hover:bg-indigo-700">Submit Application</button>
      </form>
    </div>
  )
}
