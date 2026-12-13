import { useEffect, useState } from 'react';
import { useAuth } from '../app/AuthContext.jsx';
import { api } from '../lib/api.js';
import { ErrorMessage, Loading, PageHeading } from '../components/Feedback.jsx';

export default function ProfilePage() {
  const { user } = useAuth(); const student = user.role === 'student';
  const [profile, setProfile] = useState(null); const [error, setError] = useState(null); const [message, setMessage] = useState(''); const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false);
  useEffect(() => { api(student ? '/students/me' : '/recruiters/me').then(({ profile: result }) => setProfile(result)).catch(setError).finally(() => setLoading(false)); }, [student]);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setMessage(''); setError(null); const form = new FormData(event.currentTarget); const payload = Object.fromEntries(form.entries());
    if (student) { payload.cgpa = Number(payload.cgpa); payload.graduationYear = Number(payload.graduationYear); }
    try { const result = await api(student ? '/students/me' : '/recruiters/me', { method: 'PATCH', body: payload }); setProfile(result.profile); setMessage('Your profile is up to date.'); } catch (err) { setError(err); } finally { setBusy(false); }
  }
  if (loading) return <main className="page-wrap py-12"><Loading label="Loading your profile…" /></main>;
  return <main className="page-wrap py-10 sm:py-14"><PageHeading eyebrow="Your account" title="Profile details" description="Keep your information current so placement opportunities and applicant records stay accurate." />
    <section className="max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"><div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-5"><span className="grid size-12 place-items-center rounded-full bg-indigo-50 text-lg font-bold text-indigo-700">{user.name.slice(0, 1)}</span><div><h2 className="font-semibold">{user.name}</h2><p className="mt-1 text-sm text-slate-500">{user.email}</p></div></div>
      <ErrorMessage error={error} />{message && <p role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{message}</p>}
      {profile && <form className="space-y-4" onSubmit={submit}>{student ? <><label className="form-label">Student ID<input className="form-input" name="studentId" required defaultValue={profile.studentId} /></label><label className="form-label">Branch<input className="form-input" name="branch" required defaultValue={profile.branch} /></label><div className="grid gap-4 sm:grid-cols-2"><label className="form-label">Graduation year<input className="form-input" type="number" name="graduationYear" min="2000" max="2100" required defaultValue={profile.graduationYear} /></label><label className="form-label">CGPA (out of 10)<input className="form-input" type="number" name="cgpa" min="0" max="10" step="0.01" required defaultValue={profile.cgpa} /></label></div></> : <><label className="form-label">Company name<input className="form-input" name="companyName" required defaultValue={profile.companyName} /></label><label className="form-label">Contact name<input className="form-input" name="contactName" defaultValue={profile.contactName || ''} /></label><label className="form-label">Phone<input className="form-input" name="phone" type="tel" defaultValue={profile.phone || ''} /></label></>}
        <button className="button-primary mt-2" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button></form>}
    </section>
  </main>;
}
