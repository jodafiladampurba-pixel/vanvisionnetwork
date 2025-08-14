
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function CaseStudies(){
  const t = useTranslations();
  return (
    <section className="mt-12 rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">{t('cases.heading')}</h2>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        {[1,2,3].map((i)=> (
          <div key={i} className="rounded-xl border p-4">
            <p className="text-sm text-slate-600">
              Gudang logistik 15.000 m² — 64 kamera, 100% area kritis terpantau, investigasi insiden turun 60%.
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4"><Link href="/id/studi-kasus" className="text-blue-600 underline">{t('cases.linkAll')}</Link></div>
    </section>
  );
}
