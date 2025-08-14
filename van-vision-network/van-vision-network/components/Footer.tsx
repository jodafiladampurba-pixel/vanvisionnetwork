export default function Footer(){
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8 text-sm text-slate-600">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <p>© {new Date().getFullYear()} VAN VISION NETWORK</p>
          <div className="flex gap-4">
            <a href="/privasi" className="underline">Privasi</a>
            <a href="/syarat" className="underline">S&K</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
