import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { categoryOrder, getCategoryMeta } from "../../utils/categoryMeta";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  function scrollToCategory(cat) {
    setMenuOpen(false);
    if (!isHome) {
      navigate("/", { state: { scrollTo: cat } });
      return;
    }
    document.getElementById(`section-${cat}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <header className="sticky top-0 z-50 bg-surface-raised/90 backdrop-blur-md border-b border-border">
      <div className="page-wrap">
        <div className="flex items-center justify-between h-14 sm:h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white text-sm font-black">
              C
            </div>
            <span className="text-base font-bold text-ink tracking-tight">
              Catalog<span className="text-accent">.</span>
            </span>
          </Link>

          {/* Desktop category tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {categoryOrder.map((cat) => {
              const meta = getCategoryMeta(cat);
              return (
                <button
                  key={cat}
                  onClick={() => scrollToCategory(cat)}
                  className="btn-ghost text-xs sm:text-sm gap-1.5 px-3 py-1.5"
                >
                  <span>{meta.emoji}</span>
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden btn-ghost p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className="text-lg">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-border py-3 flex flex-col gap-1">
            {categoryOrder.map((cat) => {
              const meta = getCategoryMeta(cat);
              return (
                <button
                  key={cat}
                  onClick={() => scrollToCategory(cat)}
                  className="btn-ghost justify-start text-sm w-full"
                >
                  <span>{meta.emoji}</span>
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}