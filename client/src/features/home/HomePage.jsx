import { Link } from 'react-router-dom';

const features = [
  ['01', 'Opportunities that fit', 'See drives matched to your branch, graduation year, and academic eligibility.'],
  ['02', 'A clearer process', 'Track every application as it moves from applied to interview and offer.'],
  ['03', 'One campus workspace', 'Recruiters manage candidates while placement teams see the whole picture.'],
];

export function HomePage() {
  return <main>
    <section className="overflow-hidden bg-white"><div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-28">
      <div><div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"><span className="size-1.5 rounded-full bg-indigo-600" /> Your campus career hub</div>
        <h1 className="mt-7 max-w-3xl text-5xl font-bold leading-[1.06] tracking-[-0.045em] text-slate-950 sm:text-6xl">Make your next move <span className="text-indigo-600">with clarity.</span></h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Discover placement drives that match your profile, apply with confidence, and follow every step of the hiring journey.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link className="button-primary px-6 py-3 text-sm" to="/register">Create your account <span aria-hidden="true">→</span></Link><Link className="button-outline px-6 py-3 text-sm" to="/login">Sign in</Link></div>
        <p className="mt-5 text-xs text-slate-500">For students, recruiters, and placement teams.</p>
      </div>
      <div className="relative mx-auto w-full max-w-xl"><div className="absolute -left-8 -top-6 size-40 rounded-full bg-indigo-100 blur-3xl" /><div className="absolute -bottom-8 -right-3 size-44 rounded-full bg-cyan-100 blur-3xl" />
        <div className="relative rounded-[28px] border border-slate-200 bg-[#f9fbff] p-5 shadow-[0_30px_80px_-35px_rgba(30,41,59,.35)] sm:p-7"><div className="flex items-center justify-between border-b border-slate-200 pb-5"><div><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Your placement snapshot</p><h2 className="mt-1 text-lg font-bold">A good week to explore</h2></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Live</span></div>
          <div className="grid grid-cols-2 gap-3 py-5"><div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200"><p className="text-xs text-slate-500">Active drives</p><p className="mt-2 text-3xl font-bold">12</p></div><div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200"><p className="text-xs text-slate-500">Your applications</p><p className="mt-2 text-3xl font-bold">04</p></div></div>
          <div className="space-y-3"><div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4"><div className="grid size-10 place-items-center rounded-xl bg-indigo-100 text-sm font-bold text-indigo-700">N</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Northstar Technologies</p><p className="mt-1 text-xs text-slate-500">Product Analyst · 8.2 CGPA match</p></div><span className="text-xs font-semibold text-indigo-600">View</span></div>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4"><div className="grid size-10 place-items-center rounded-xl bg-amber-100 text-sm font-bold text-amber-700">A</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Atlas Financial</p><p className="mt-1 text-xs text-slate-500">Software Engineer · Deadline in 5 days</p></div><span className="text-xs font-semibold text-emerald-600">Eligible</span></div></div>
          <div className="mt-5 flex items-center gap-3 rounded-2xl bg-indigo-600 p-4 text-white"><div className="grid size-9 place-items-center rounded-full bg-white/15">✓</div><div><p className="text-sm font-semibold">Your profile is ready</p><p className="mt-0.5 text-xs text-indigo-100">Eligibility checks are automatic.</p></div></div>
        </div>
      </div>
    </div></section>
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20"><div className="mb-8 max-w-xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Built around your journey</p><h2 className="mt-3 text-3xl font-bold tracking-tight">Everything in sync.</h2></div><div className="grid gap-4 md:grid-cols-3">{features.map(([number, title, body]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="text-xs font-bold text-indigo-600">{number}</span><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div></section>
  </main>;
}
