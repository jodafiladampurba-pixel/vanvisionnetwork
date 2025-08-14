export default function NetworkingPage(){
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold">Desain & Implementasi Jaringan Tahan Beban</h1>
      <p className="mt-3 text-slate-600">Topologi rapi, segmentasi aman, dokumentasi lengkap.</p>
      <ul className="mt-6 list-disc pl-6 space-y-2 text-slate-700">
        <li>Site survey & heatmap Wi‑Fi → jangkauan stabil</li>
        <li>Switching & VLAN → keamanan antar departemen</li>
        <li>Redundansi & failover → minim downtime</li>
        <li>Monitoring & alerting → respons cepat terhadap insiden</li>
      </ul>
    </main>
  );
}
