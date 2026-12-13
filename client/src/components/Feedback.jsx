export function ErrorMessage({ error }) {
  if (!error) return null;
  const details = Array.isArray(error.details) ? error.details.map((item) => typeof item === 'string' ? item : item.message).join(' · ') : '';
  return <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error.message}{details ? `: ${details}` : ''}</div>;
}
export function Loading({ label = 'Loading…' }) { return <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">{label}</div>; }
export function EmptyState({ title, description, action }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"><h3 className="font-semibold text-slate-900">{title}</h3>{description && <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">{description}</p>}{action && <div className="mt-5">{action}</div>}</div>;
}
export function PageHeading({ eyebrow, title, description, children }) {
  return <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div>{eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">{eyebrow}</p>}<h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{title}</h1>{description && <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>}</div>{children && <div className="shrink-0">{children}</div>}</div>;
}
