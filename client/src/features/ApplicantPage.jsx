import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { EmptyState, ErrorMessage, Loading, PageHeading } from '../components/Feedback.jsx';

const nextStatuses = ['screening', 'interview', 'offer', 'rejected'];

export default function ApplicantPage() {
  const { id } = useParams(); const [drive, setDrive] = useState(null); const [applications, setApplications] = useState([]); const [error, setError] = useState(null); const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(null); const [reload, setReload] = useState(0);
  useEffect(() => {
    let active = true; setLoading(true);
    Promise.all([api(`/drives/${id}`), api(`/applications/drives/${id}`)]).then(([driveResult, result]) => { if (!active) return; setDrive(driveResult.drive); setApplications(result.applications); }).catch((err) => active && setError(err)).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id, reload]);
  async function update(applicationId, status) { setBusy(applicationId); setError(null); try { await api(`/applications/${applicationId}/status`, { method: 'PATCH', body: { status } }); setReload((v) => v + 1); } catch (err) { setError(err); } finally { setBusy(null); } }
  if (loading) return <main className="page-wrap py-12"><Loading label="Loading applicants…" /></main>;
  return <main className="page-wrap py-10 sm:py-14"><PageHeading eyebrow="Recruiter pipeline" title={drive?.title || 'Applicants'} description={`${drive?.companyName || 'This drive'} · Review candidates and update each stage.`}><Link to="/drives" className="button-outline">Back to drives</Link></PageHeading><ErrorMessage error={error} />
    {!applications.length ? <EmptyState title="No applicants yet" description="Applications will appear here as eligible students apply." /> : <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="hidden grid-cols-[1.3fr_1fr_.8fr_1fr] gap-3 bg-slate-50 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid"><span>Candidate</span><span>Academic profile</span><span>Applied</span><span>Stage</span></div><div className="divide-y divide-slate-100">{applications.map((application) => { const student = application.studentId; const person = student?.userId; return <article key={application._id} className="grid gap-3 px-5 py-5 sm:grid-cols-[1.3fr_1fr_.8fr_1fr] sm:items-center"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700">{person?.name?.slice(0, 1) || 'S'}</span><div><p className="font-semibold">{person?.name || student?.studentId || 'Student'}</p><p className="mt-1 text-xs text-slate-500">{person?.email || ''}</p></div></div><div className="text-sm text-slate-600">{student?.branch || '—'}<p className="mt-1 text-xs text-slate-500">CGPA {student?.cgpa ?? '—'} · Class of {student?.graduationYear ?? '—'}</p></div><p className="text-xs text-slate-500">{new Date(application.createdAt).toLocaleDateString()}</p><div><label className="sr-only" htmlFor={`status-${application._id}`}>Update status</label><select id={`status-${application._id}`} className="form-input py-2 text-sm capitalize" value={application.status === 'applied' ? '' : application.status} disabled={busy === application._id} onChange={(event) => update(application._id, event.target.value)}><option value="" disabled>Applied</option>{nextStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></div></article>; })}</div></div>}
  </main>;
}
