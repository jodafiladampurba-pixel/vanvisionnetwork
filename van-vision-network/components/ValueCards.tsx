
import { ShieldCheck, Zap, Lock, CircleDollarSign } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ValueCards(){
  const t = useTranslations();
  const Card = ({icon: Icon, title, desc}: any) => (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3"><Icon /> <h3 className="font-semibold">{title}</h3></div>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  );
  return (
    <section className="mt-12 grid md:grid-cols-4 gap-4">
      <Card icon={Zap} title={t('values.fast.title')} desc={t('values.fast.desc')} />
      <Card icon={ShieldCheck} title={t('values.reliable.title')} desc={t('values.reliable.desc')} />
      <Card icon={Lock} title={t('values.secure.title')} desc={t('values.secure.desc')} />
      <Card icon={CircleDollarSign} title={t('values.fair.title')} desc={t('values.fair.desc')} />
    </section>
  );
}
