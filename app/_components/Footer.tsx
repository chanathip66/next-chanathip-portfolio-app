export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-center py-6">
      <p className="text-sm">
        © {new Date().getFullYear()} Chanathip · Built with Next.js &amp; Tailwind CSS
      </p>
    </footer>
  );
}
