import type { NavigationItem } from "./Navbar";
import { Link } from "react-router-dom";
import { FaPaw, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const navigation: NavigationItem[] = [
  { name: "Home", to: "/" },
  { name: "Animals", to: "/animals" },
  { name: "Tickets", to: "/tickets" },
  { name: "About", to: "/about" },
];

const legal = [
  "Privacy Policy",
  "Animal Welfare",
  "Careers",
  "Conservation Partners",
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-background">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
        {/* logo + blurb */}
        <div className="flex flex-col gap-4">
          <a href="/" className="flex items-center gap-2.5 group w-fit">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/15 text-accent group-hover:bg-accent/25 transition-colors">
              <FaPaw className="text-sm" />
            </span>
            <span className="font-kavoon text-base xl:text-lg tracking-wide">
              Zoo Explorer
            </span>
          </a>
          <p className="text-sm text-background/60 max-w-xs">
            A home for wildlife discovery and conservation, open every day of
            the year.
          </p>
          <div className="flex gap-4 pt-1">
            <a
              href="#"
              aria-label="Instagram"
              className="text-background/60 hover:text-accent transition-colors"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="text-background/60 hover:text-accent transition-colors"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-background/60 hover:text-accent transition-colors"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* real nav */}
        <div>
          <h3 className="font-kavoon text-sm text-accent mb-4 tracking-wide">
            Explore
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            {navigation.map(({ name, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* legal / info links */}
        <div>
          <h3 className="font-kavoon text-sm text-accent mb-4 tracking-wide">
            Information
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            {legal.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="max-w-6xl mx-auto px-6 py-5 text-center text-xs text-background/50">
          © {year} Zoo Explorer. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
