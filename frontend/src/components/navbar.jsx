
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Notices", path: "/notices" },
    { name: "Ask Freely", path: "/ask-freely" },
    { name: "AI Assistant", path: "/ai-assistant" },
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium no-underline transition ${
      isActive
        ? "text-purple-600"
        : "text-gray-600 hover:text-purple-600"
    }`;

  return (
    <nav className="relative w-full border-b border-gray-200 bg-white px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-xl font-bold text-white">
            U
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">Un-Mute</h2>
            <span className="text-xs font-semibold tracking-widest text-purple-600">
              CAMPUS
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
            aria-label="Toggle theme"
            className="rounded-lg bg-purple-50 px-3 py-2 text-sm font-medium text-purple-700"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-semibold text-purple-700 sm:flex">
            A
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-gray-200 px-3 py-2 text-lg text-gray-700 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-4 border-b border-gray-200 bg-white px-6 py-5 shadow-lg md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
