export default function RecruiterDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Recruiter Dashboard</h2>
        <p className="text-gray-600">Overview of applicants and tasks.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border bg-white p-5">
          <div className="text-sm text-gray-500">Active Applicants</div>
          <div className="mt-2 text-3xl font-bold">12</div>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <div className="text-sm text-gray-500">Pending Reviews</div>
          <div className="mt-2 text-3xl font-bold">5</div>
        </div>
      </div>
      <div className="rounded-xl border bg-white p-5">
        <div className="font-medium">Recent Applications</div>
        <ul className="mt-3 divide-y">
          {[{name:'A. Khan', visa:'Express Entry'}, {name:'S. Lee', visa:'Study Permit'}, {name:'M. Singh', visa:'PNP'}].map((r, i) => (
            <li key={i} className="py-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{r.name}</div>
                <div className="text-xs text-gray-500">{r.visa}</div>
              </div>
              <button className="text-sm text-indigo-600 hover:text-indigo-800">Open</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
