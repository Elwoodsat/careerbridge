import { useState } from "react";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex items-center justify-between">

        {/* Brand logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="bg-blue-700 text-white p-2.5 rounded-xl">
            <BriefcaseBusiness size={26} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Career<span className="text-blue-700">Bridge</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="font-medium text-slate-700 hover:text-blue-700 transition"
          >
            Home
          </Link>

          <Link
            to="/#listings"
            className="bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
          >
            Browse Jobs
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 px-5 py-4 space-y-3">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block font-medium text-slate-700 py-2"
          >
            Home
          </Link>

          <Link
            to="/#listings"
            onClick={() => setMenuOpen(false)}
            className="block bg-blue-700 text-white rounded-xl px-4 py-3 text-center"
          >
            Browse Jobs
          </Link>
        </div>
      )}
    </header>
  );
}