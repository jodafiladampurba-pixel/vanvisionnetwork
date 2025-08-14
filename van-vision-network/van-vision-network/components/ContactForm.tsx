
'use client';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations, useLocale } from 'next-intl';

const schema = z.object({
  nama: z.string().min(2),
  email: z.string().email(),
  telepon: z.string().min(8),
  perusahaan: z.string().optional(),
  kebutuhan: z.string().min(10),
  kota: z.string().min(2),
  anggaran: z.enum(['<25jt','25–100jt','>100jt']).optional(),
  hp: z.string().optional(),
  agree: z.boolean().refine(v=>v, { message: 'Required' }),
});
type FormData = z.infer<typeof schema>;

export default function ContactForm(){
  const t = useTranslations();
  const locale = useLocale();
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm<FormData>({
    resolver: zodResolver(schema)
  });
  const onSubmit = async (data: FormData) => {
    if (data.hp) return;
    await fetch('/api/kontak', { method: 'POST', body: JSON.stringify({ ...data, locale }) });
    alert('Terima kasih! / Thank you!');
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
      <input placeholder={t('form.name')} {...register('nama')} className="w-full rounded-xl border p-3" />
      <input placeholder={t('form.email')} {...register('email')} className="w-full rounded-xl border p-3" />
      <input placeholder={t('form.phone')} {...register('telepon')} className="w-full rounded-xl border p-3" />
      <input placeholder={t('form.company')} {...register('perusahaan')} className="w-full rounded-xl border p-3" />
      <input placeholder={t('form.city')} {...register('kota')} className="w-full rounded-xl border p-3" />
      <select {...register('anggaran')} className="w-full rounded-xl border p-3">
        <option value="">{t('form.budget')}</option>
        <option value="<25jt">{t('form.budget.low')}</option>
        <option value="25–100jt">{t('form.budget.mid')}</option>
        <option value=">100jt">{t('form.budget.high')}</option>
      </select>
      <textarea placeholder={t('form.need')} {...register('kebutuhan')} className="w-full rounded-xl border p-3" rows={5} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" {...register('agree')} /> 
        <span dangerouslySetInnerHTML={{__html: t('form.privacy', {policy: `<a href='/id/privasi' class='underline'>${t('form.privacy.link')}</a>`})}} />
      </label>
      <button className="rounded-2xl bg-blue-600 px-5 py-3 text-white">{t('form.submit')}</button>
      {isSubmitSuccessful && <p className="text-green-600">OK</p>}
    </form>
  );
}
