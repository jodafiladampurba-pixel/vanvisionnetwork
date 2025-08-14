
import Link from "next/link";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "./LocaleSwitcher";

export default function Navbar(){
  const t = useTranslations();
  return (
    <header className="border-b bg-white">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/id" className="font-bold">{t('brand.name')}</Link>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/id/layanan">{t('nav.services')}</Link>
          <Link href="/id/studi-kasus">{t('nav.cases')}</Link>
          <Link href="/id/tentang">{t('nav.about')}</Link>
          <Link href="/id/blog">{t('nav.blog')}</Link>
          <Link href="/id/karier">{t('nav.careers')}</Link>
          <Link href="/id/kontak" className="rounded-xl bg-blue-600 px-4 py-2 text-white">{t('nav.contact')}</Link>
          <LocaleSwitcher />
        </div>
      </nav>
    </header>
  );
}
