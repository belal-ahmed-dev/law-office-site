import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLang } from "../i18n.jsx";

const links = [
  { to: "/", key: "nav.home" },
  { to: "/practices", key: "nav.practices" },
  { to: "/about", key: "nav.about" },
  { to: "/contact", key: "nav.contact" }
];

export default function Header() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `border-b py-1.5 text-sm font-medium transition ${
      isActive ? "border-gold text-ink" : "border-transparent text-ink hover:border-gold"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-paper/95 backdrop-blur">
      <div className="wrap flex min-h-[80px] items-center gap-5">
        <NavLink to="/" className="me-auto flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border border-gold font-display text-xl text-gold">أ</span>
          <span className="leading-tight">
            <strong className="block font-display text-lg">{t("brand.name")}</strong>
            <small className="text-xs text-ink/60">{t("brand.tag")}</small>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={navClass}>
              {t(link.key)}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={toggle}
            className="border border-ink px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider hover:bg-ink hover:text-paper"
            aria-label={lang === "ar" ? "Switch to English" : "التبديل للعربية"}
          >
            {lang === "ar" ? "EN" : "ع"}
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="grid h-11 w-11 place-items-center border border-ink-line md:hidden"
        >
          <span className="sr-only">{t("a11y.menu")}</span>
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-ink" />
            <span className="block h-0.5 w-5 bg-ink" />
            <span className="block h-0.5 w-5 bg-ink" />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-ink-line bg-white px-5 py-3 md:hidden" aria-label="Main">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className="block border-b border-ink-line py-3 text-sm font-medium"
            >
              {t(link.key)}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => {
              toggle();
              setOpen(false);
            }}
            className="mt-3 border border-ink px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider"
          >
            {lang === "ar" ? "EN" : "ع"}
          </button>
        </nav>
      )}
    </header>
  );
}
