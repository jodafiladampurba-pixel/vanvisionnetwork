export default function ManagedServicePage(){
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold">Tenang, Kami yang Memantau</h1>
      <p className="mt-3 text-slate-600">Monitoring 24/7, preventive maintenance, laporan bulanan.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="rounded-xl border p-4 bg-white">
          <h3 className="font-semibold">Basic</h3>
          <ul className="mt-2 text-sm space-y-1">
            <li>SLA 8 jam</li><li>Remote support</li><li>Health check bulanan</li>
          </ul>
        </div>
        <div className="rounded-xl border p-4 bg-white">
          <h3 className="font-semibold">Pro</h3>
          <ul className="mt-2 text-sm space-y-1">
            <li>SLA 4 jam</li><li>On-site 1×/bln</li><li>Laporan KPI</li>
          </ul>
        </div>
        <div className="rounded-xl border p-4 bg-white">
          <h3 className="font-semibold">Enterprise</h3>
          <ul className="mt-2 text-sm space-y-1">
            <li>SLA 2 jam</li><li>On-site 2×/bln</li><li>Spare minor</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
