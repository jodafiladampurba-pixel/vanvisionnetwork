
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Hero(){
  const t = useTranslations();
  return (
    <section className="grid md:grid-cols-2 items-center gap-8">
      <div>
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">{t('hero.title')}</h1>
        <p className="mt-4 text-slate-600">{t('hero.subtitle')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/id/kontak" className="rounded-2xl px-5 py-3 bg-blue-600 text-white hover:bg-blue-700">{t('cta.quote')}</Link>
          <Link href="/id/kontak" className="rounded-2xl px-5 py-3 border border-slate-300 hover:bg-white">{t('cta.survey')}</Link>
        </div>
      </div>
      <div className="rounded-2xl bg-white border p-6 shadow-sm">
        <ul className="space-y-3 text-sm">
          <li>✓ Implementasi cepat & rapi</li>
          <li>✓ Arsitektur aman & scalable</li>
          <li>✓ Monitoring & SLA respons cepat</li>
          <li>✓ Biaya transparan</li>
        </ul>
      </div>
    </section>
  );
}
