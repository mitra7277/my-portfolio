import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaFileDownload } from "react-icons/fa";
import { navLinks, personalInfo } from "../data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let current = "";
      for (const section of sections) {
        if (window.scrollY >= section.offsetTop - 120) {
          current = "#" + section.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    if (menuOpen) setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    e.preventDefault();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0f1d]/90 backdrop-blur-xl border-b border-slate-800 shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="flex items-center gap-2 font-bold text-white text-lg group"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-black text-sm font-mono group-hover:rotate-12 group-hover:scale-110 transition-transform">
            {"</>"}
          </span>
          <span className="hidden sm:inline text-lg">
            {personalInfo.firstName} <span className="text-primary">{personalInfo.lastName}</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3.5 py-2 rounded-lg text-base font-medium transition-colors relative group ${
                  active === link.href
                    ? "text-primary"
                    : "text-text-muted hover:text-white"
                }`}
              >
                {link.label}
                <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-gradient-to-r from-blue-400 to-violet-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-black font-semibold text-base hover:shadow-lg hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              <FaFileDownload />
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-text-muted hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px] border-t border-slate-800" : "max-h-0"
        }`}
      >
        <ul className="px-5 py-4 bg-[#0a0f1d]/95 backdrop-blur-xl space-y-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  active === link.href
                    ? "text-primary bg-slate-800/50"
                    : "text-text-muted hover:text-white hover:bg-slate-800/30"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={personalInfo.resumeUrl}
              download
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-base font-semibold text-black"
            >
              <FaFileDownload />
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}