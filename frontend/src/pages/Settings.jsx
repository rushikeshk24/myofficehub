import Navbar from '../components/Navbar';

export default function Settings() {
  return (
    <>
      <Navbar title="Settings" subtitle="Environment and integration configuration" />
      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
        <p className="text-sm text-slate-400 mb-4">
          Configure environment, API keys and marketplace integrations here. This is a starter
          panel you can extend to match your exact Amazon/Flipkart style workflows.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">
              Backend
            </p>
            <p>
              API base URL:{' '}
              <code className="rounded bg-slate-900 px-1.5 py-0.5 text-xs">
                http://localhost:5000
              </code>
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">
              Frontend
            </p>
            <p>
              App URL:{' '}
              <code className="rounded bg-slate-900 px-1.5 py-0.5 text-xs">
                http://localhost:5173
              </code>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

