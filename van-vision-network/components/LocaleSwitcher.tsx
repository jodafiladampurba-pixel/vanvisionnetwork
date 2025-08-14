
'use client';
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function LocaleSwitcher(){
  const pathname = usePathname();
  if (!pathname) return null;
  const parts = pathname.split('/').filter(Boolean);
  const current = parts[0] === 'en' ? 'en' : 'id';
  const rest = parts.slice(1).join('/');
  const other = current === 'en' ? 'id' : 'en';
  const href = '/' + [other, rest].filter(Boolean).join('/');
  return (
    <Link href={href} className="border rounded-xl px-3 py-1 text-xs">
      {other.toUpperCase()}
    </Link>
  );
}
