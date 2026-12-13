import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/AuthContext.jsx';
import { ErrorMessage } from '../../components/Feedback.jsx';

function AuthFrame({ title, subtitle, children, footer }) {
  return <main className="page-wrap grid min-h-[calc(100vh-140px)] place-items-center py-12"><section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"><div className="mb-7"><p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Welcome to PlaceMate</p><h1 className="mt-2 text-3xl font-bold tracking-tight">{title}</h1><p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p></div>{children}<p className="mt-7 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">{footer}</p></section></main>;
}

export function LoginPage() {
  const { login } = useAuth(); const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '' }); const [error, setError] = useState(null); const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setBusy(true); setError(null); try { await login(values); navigate('/dashboard'); } catch (err) { setError(err); } finally { setBusy(false); } }
  return <AuthFrame title="Sign in" subtitle="Pick up where you left off in your placement journey." footer={<>New to PlaceMate? <Link className="font-semibold text-indigo-600" to="/register">Create an account</Link></>}>
    <form className="space-y-4" onSubmit={submit}><ErrorMessage error={error} /><label className="form-label">Email address<input className="form-input" type="email" autoComplete="email" required value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} placeholder="you@college.edu" /></label><label className="form-label">Password<input className="form-input" type="password" autoComplete="current-password" required value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} placeholder="Your password" /></label><button className="button-primary w-full justify-center py-3" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form>
  </AuthFrame>;
}

export function RegisterPage() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [values, setValues] = useState({ name: '', email: '', password: '', studentId: '', branch: '', graduationYear: '', cgpa: '', companyName: '', contactName: '', phone: '', officerInviteCode: '' });
  const [error, setError] = useState(null); const [busy, setBusy] = useState(false);
  const update = (key) => (event) => setValues({ ...values, [key]: event.target.value });
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError(null);
    const body = { name: values.name, email: values.email, password: values.password, role };
    if (role === 'student') body.studentProfile = { studentId: values.studentId, branch: values.branch, graduationYear: Number(values.graduationYear), cgpa: Number(values.cgpa) };
    if (role === 'recruiter') body.recruiterProfile = { companyName: values.companyName, contactName: values.contactName, phone: values.phone };
    if (role === 'placement_officer') body.officerInviteCode = values.officerInviteCode;
    try { await register(body); navigate('/dashboard'); } catch (err) { setError(err); } finally { setBusy(false); }
  }
  return <AuthFrame title="Create your account" subtitle="Choose your role and add the details needed to get started." footer={<>Already registered? <Link className="font-semibold text-indigo-600" to="/login">Sign in</Link></>}>
    <form className="space-y-4" onSubmit={submit}><ErrorMessage error={error} />
      <label className="form-label">I am a<select className="form-input" value={role} onChange={(e) => setRole(e.target.value)}><option value="student">Student</option><option value="recruiter">Recruiter</option><option value="placement_officer">Placement officer</option></select></label>
      <div className="grid gap-4 sm:grid-cols-2"><label className="form-label">Full name<input className="form-input" required minLength={2} maxLength={100} value={values.name} onChange={update('name')} /></label><label className="form-label">Email address<input className="form-input" type="email" autoComplete="email" required value={values.email} onChange={update('email')} /></label></div>
      <label className="form-label">Password<input className="form-input" type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={values.password} onChange={update('password')} /><span className="mt-1 block font-normal text-slate-500">Use at least 8 characters.</span></label>
      {role === 'student' && <div className="grid gap-4 sm:grid-cols-2"><label className="form-label">Student ID<input className="form-input" required value={values.studentId} onChange={update('studentId')} /></label><label className="form-label">Branch<input className="form-input" required placeholder="Computer Science" value={values.branch} onChange={update('branch')} /></label><label className="form-label">Graduation year<input className="form-input" type="number" min="2000" max="2100" required value={values.graduationYear} onChange={update('graduationYear')} /></label><label className="form-label">CGPA (out of 10)<input className="form-input" type="number" min="0" max="10" step="0.01" required value={values.cgpa} onChange={update('cgpa')} /></label></div>}
      {role === 'recruiter' && <div className="grid gap-4 sm:grid-cols-2"><label className="form-label sm:col-span-2">Company name<input className="form-input" required value={values.companyName} onChange={update('companyName')} /></label><label className="form-label">Contact name<input className="form-input" value={values.contactName} onChange={update('contactName')} /></label><label className="form-label">Phone<input className="form-input" type="tel" value={values.phone} onChange={update('phone')} /></label></div>}
      {role === 'placement_officer' && <label className="form-label">Officer invite code<input className="form-input" type="password" required value={values.officerInviteCode} onChange={update('officerInviteCode')} /><span className="mt-1 block font-normal text-slate-500">Provided by your placement team administrator.</span></label>}
      <button className="button-primary w-full justify-center py-3" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
    </form>
  </AuthFrame>;
}
