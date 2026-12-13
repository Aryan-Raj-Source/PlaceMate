import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../app/AuthContext.jsx';
import { api } from '../lib/api.js';
import { EmptyState, ErrorMessage, Loading, PageHeading } from '../components/Feedback.jsx';

const labels = { student: 'Your placement journey', recruiter: 'Recruiter workspace', placement_officer: 'Campus overview' };
const descriptions = { student: 'A clear view of open opportunities and every application in progress.', recruiter: 'Create job drives and keep applicants moving through your selection process.', placement_officer: 'See placement activity across students, recruiters, drives, and applications.' };
const statusLabels = { applied: 'Applied', screening: 'Screening', interview: 'Interview', offer: 'Offer', rejected: 'Not selected', withdrawn: 'Withdrawn' };

function StatCard({ label, value }) { return <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-3 text-3xl font-bold tracking-tight">{value ?? '—'}</p></div>; }

function RecruiterDriveForm({ created }) {
  const [error, setError] = useState(null); const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); const formElement = event.currentTarget; const form = new FormData(formElement); setBusy(true); setError(null);
    const branches = String(form.get('branches') || '').split(',').map((v) => v.trim()).filter(Boolean);
    const graduationYears = String(form.get('graduationYears') || '').split(',').map((v) => Number(v.trim())).filter(Number.isFinite);
    try {
      await api('/drives', { method: 'POST', body: { title: form.get('title'), description: form.get('description'), location: form.get('location'), packageLpa: form.get('packageLpa') ? Number(form.get('packageLpa')) : undefined, eligibility: { minCgpa: Number(form.get('minCgpa') || 0), branches, graduationYears }, applicationDeadline: new Date(form.get('applicationDeadline')).toISOString(), status: 'open' } });
      formElement.reset(); created();
    } catch (err) { setError(err); } finally { setBusy(false); }
  }
  return <div><h2 className="mb-4 text-xl font-bold">Post a job drive</h2><form onSubmit={submit} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5"><ErrorMessage error={error} />
    <label className="form-label">Role title<input className="form-input" name="title" required minLength="2" maxLength="140" placeholder="Software Engineer" /></label>
    <label className="form-label">Description<textarea className="form-input min-h-24" name="description" required maxLength="10000" /></label>
    <div className="grid grid-cols-2 gap-3"><label className="form-label">Location<input className="form-input" name="location" /></label><label className="form-label">Package (LPA)<input className="form-input" name="packageLpa" type="number" min="0" step="0.1" /></label></div>
    <div className="grid grid-cols-2 gap-3"><label className="form-label">Minimum CGPA<input className="form-input" name="minCgpa" type="number" min="0" max="10" step="0.01" defaultValue="0" /></label><label className="form-label">Apply by<input className="form-input" name="applicationDeadline" type="date" required min={new Date().toISOString().slice(0, 10)} /></label></div>
    <label className="form-label">Branches <span className="font-normal text-slate-500">(comma separated; blank means all)</span><input className="form-input" name="branches" /></label>
    <label className="form-label">Graduation years <span className="font-normal text-slate-500">(comma separated; blank means all)</span><input className="form-input" name="graduationYears" /></label>
    <button className="button-primary w-full justify-center" disabled={busy}>{busy ? 'Publishing…' : 'Publish drive →'}</button>
  </form></div>;
}

export default function DashboardPage() {
  const { user } = useAuth(); const [data, setData] = useState(null); const [apps, setApps] = useState([]); const [drives, setDrives] = useState([]);
  const [error, setError] = useState(null); const [loading, setLoading] = useState(true); const [reload, setReload] = useState(0);
  useEffect(() => {
    let active = true; setLoading(true); setError(null);
    const requests = [api('/dashboards/me')];
    if (user.role === 'student') requests.push(api('/applications/me'));
    if (user.role === 'recruiter') requests.push(api('/drives'));
    Promise.all(requests).then((results) => { if (!active) return; setData(results[0].dashboard); if (user.role === 'student') setApps(results[1].applications); if (user.role === 'recruiter') setDrives(results[1].drives); }).catch((err) => active && setError(err)).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [user.role, reload]);
  if (loading) return <main className="page-wrap py-12"><Loading label="Loading your overview…" /></main>;
  return <main className="page-wrap py-10 sm:py-14">
    <PageHeading eyebrow={user.role.replace('_', ' ')} title={`Good to see you, ${user.name.split(' ')[0]}.`} description={descriptions[user.role]}><Link to="/drives" className="button-outline">{user.role === 'student' ? 'Browse drives' : 'View drives'} →</Link></PageHeading>
    <ErrorMessage error={error} />
    {data && <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {user.role === 'student' && <><StatCard label="Active drives" value={data.activeDriveCount} /><StatCard label="Applications" value={data.applicationCount} /><StatCard label="In interviews" value={data.statuses.interview || 0} /><StatCard label="Offers" value={data.statuses.offer || 0} /></>}
      {user.role === 'recruiter' && <><StatCard label="All drives" value={data.driveCount} /><StatCard label="Open drives" value={data.openDriveCount} /><StatCard label="Applicants" value={data.applicantCount} /><StatCard label="Offers made" value={data.statuses.offer || 0} /></>}
      {user.role === 'placement_officer' && <><StatCard label="Students" value={data.studentCount} /><StatCard label="Recruiters" value={data.recruiterCount} /><StatCard label="Open drives" value={data.openDriveCount} /><StatCard label="Applications" value={data.applicationCount} /></>}
    </section>}
    {user.role === 'student' && <section className="mt-12"><div className="mb-5 flex items-end justify-between"><h2 className="text-xl font-bold">Recent applications</h2><Link to="/drives" className="text-sm font-semibold text-indigo-600">Explore drives →</Link></div>{apps.length ? <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">{apps.slice(0, 6).map((item) => <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center" key={item._id}><div className="min-w-0 flex-1"><p className="font-semibold">{item.driveId?.title || 'Job drive'}</p><p className="mt-1 text-xs text-slate-500">{item.driveId?.companyName} · Applied {new Date(item.createdAt).toLocaleDateString()}</p></div><span className="status-pill">{statusLabels[item.status] || item.status}</span></div>)}</div> : <EmptyState title="Your next opportunity is waiting" description="Explore active drives and apply to the roles that match your goals." action={<Link className="button-primary" to="/drives">Find a drive</Link>} />}</section>}
    {user.role === 'recruiter' && <section className="mt-12 grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><RecruiterDriveForm created={() => setReload((v) => v + 1)} /><div><h2 className="mb-4 text-xl font-bold">Your job drives</h2>{drives.length ? <div className="space-y-3">{drives.slice(0, 8).map((drive) => <div key={drive._id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="truncate font-semibold">{drive.title}</p><span className="status-pill">{drive.status}</span></div><p className="mt-1 text-xs text-slate-500">Apply by {new Date(drive.applicationDeadline).toLocaleDateString()}</p></div><Link className="button-outline py-2 text-xs" to={`/drives/${drive._id}/applicants`}>Manage applicants</Link></div>)}</div> : <EmptyState title="No drives posted yet" description="Create your first drive to start meeting candidates." />}</div></section>}
    {user.role === 'placement_officer' && <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="text-xl font-bold">Placement activity at a glance</h2><div className="mt-5 grid gap-4 sm:grid-cols-3">{Object.entries(data?.statuses || {}).map(([status, count]) => <div key={status} className="rounded-xl bg-slate-50 p-4"><p className="text-xs font-medium text-slate-500">{statusLabels[status] || status}</p><p className="mt-2 text-2xl font-bold">{count}</p></div>)}</div></section>}
  </main>;
}
