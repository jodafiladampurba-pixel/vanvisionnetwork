export default function Testimonials(){
  return (
    <section className="mt-12 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Apa Kata Klien</h2>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        {["Ritel X","Gudang Y","Sekolah Z"].map((name,i)=>(
          <div key={i} className="rounded-xl border p-4 text-sm text-slate-600">
            <p>"VVN menata jaringan kami jadi stabil, dan akses CCTV dari pusat jadi mulus."</p>
            <p className="mt-2 font-semibold">— {name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
