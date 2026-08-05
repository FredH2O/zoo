import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router-dom";

type NavigationItem = {
  name: string;
  to: "/" | "/animals" | "/tickets" | "/about";
};

const navigation: NavigationItem[] = [
  {
    name: "Home",
    to: "/",
  },
  {
    name: "Animals",
    to: "/animals",
  },
  {
    name: "Tickets",
    to: "/tickets",
  },
  {
    name: "About",
    to: "/about",
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-primary text-white p-4">
      <div className="flex items-center justify-between">
        <h1>Zoo Explorer</h1>

        {/*desktop view */}
        <ul className="hidden md:flex gap-6">
          {navigation.map(({ name, to }) => (
            <li key={name}>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-accent font-bold"
                    : "hover:text-accent transition"
                }
                to={to}
              >
                {" "}
                {name}{" "}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* mobile burger */}
        <button
          aria-label="Toggle navigation menu"
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* mobile dropdown */}
      {open && (
        <ul className="md:hidden mt-4 flex flex-col gap-4">
          {navigation.map(({ name, to }) => (
            <li key={name}>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-accent font-bold"
                    : "hover:text-accent transition"
                }
                to={to}
                onClick={() => setOpen(false)}
              >
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
