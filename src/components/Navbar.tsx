import { useState } from "react";
import { FaBars, FaTimes, FaPaw } from "react-icons/fa";
import { NavLink } from "react-router-dom";

type NavigationItem = {
  name: string;
  to: "/" | "/animals" | "/tickets" | "/about";
};

const navigation: NavigationItem[] = [
  { name: "Home", to: "/" },
  { name: "Animals", to: "/animals" },
  { name: "Tickets", to: "/tickets" },
  { name: "About", to: "/about" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] xl:w-[90%] max-w-6xl px-6 xl:px-8 py-3 bg-primary/85 backdrop-blur-md border border-sand/20 rounded-2xl xl:rounded-full shadow-[var(--shadow)] text-background">
      <div className="flex items-center justify-between">
        {/* logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/15 text-accent group-hover:bg-accent/25 transition-colors">
            <FaPaw className="text-sm" />
          </span>
          <span className="font-kavoon text-base xl:text-lg text-background tracking-wide">
            Zoo Explorer
          </span>
        </a>

        {/* desktop nav */}
        <ul className="hidden xl:flex items-center gap-8 font-dm">
          {navigation.map(({ name, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium tracking-wide transition-colors group ${
                    isActive
                      ? "text-accent"
                      : "text-background/80 hover:text-background"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {name}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-accent transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* tickets CTA - desktop only */}
        <NavLink
          to="/tickets"
          className="hidden xl:inline-flex items-center rounded-full bg-accent px-5 py-2 font-dm text-sm font-medium text-heading hover:bg-accent/90 transition-colors"
        >
          Get Tickets
        </NavLink>

        {/* mobile burger */}
        <button
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="xl:hidden text-xl text-background"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* mobile dropdown */}
      {open && (
        <ul className="xl:hidden mt-4 pt-4 border-t border-sand/20 flex flex-col gap-1 font-dm">
          {navigation.map(({ name, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 py-2.5 px-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "text-accent bg-accent/10"
                      : "text-background/80 hover:bg-background/5 hover:text-background"
                  }`
                }
              >
                {name}
              </NavLink>
            </li>
          ))}
          <li className="pt-2">
            <NavLink
              to="/tickets"
              onClick={() => setOpen(false)}
              className="block text-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-heading"
            >
              Get Tickets
            </NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
