import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu } from "lucide-react";

import SocialLinks from "../common/SocialLinks";
import MobileSidebar from "./MobileSidebar";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <div className="nav">
          <Link
            to="/"
            className="brand"
            aria-label="Nikkahly home"
          >
            <img
              src="/nikkahly-logo.png"
              alt="Nikkahly Marriage Bureau"
            />
          </Link>

          <nav aria-label="Main navigation">
            {links.map(([to, label]) => (
              <NavLink
                end={to === "/"}
                to={to}
                key={to}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-right">
            <SocialLinks light />
            <span className="nav-divider" />

            <Link className="nav-cta" to="/contact">
              Get in Touch <ArrowRight />
            </Link>
          </div>

          <button
            className="menu"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
          >
            <Menu />
          </button>
        </div>
      </header>

      <MobileSidebar
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
