
import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { X, ChevronRight, ArrowUpRight } from "lucide-react";
import SocialLinks from "../common/SocialLinks";
import { getWhatsAppUrl } from "../../utils/whatsapp";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function MobileSidebar({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="shade"
            aria-label="Close navigation"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.aside
            className="sidebar"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              damping: 26,
              stiffness: 240,
            }}
          >
            <div className="side-top">
              <span className="side-wordmark">Nikkahly</span>

              <button
                onClick={onClose}
                aria-label="Close menu"
              >
                <X />
              </button>
            </div>

            <span className="eyebrow">
              A MEANINGFUL BEGINNING
            </span>

            {links.map(([to, label], index) => (
              <NavLink
                end={to === "/"}
                to={to}
                key={to}
                onClick={onClose}
              >
                <small>0{index + 1}</small>
                {label}
                <ChevronRight />
              </NavLink>
            ))}

            <div className="side-bottom">
              <p>
                Thoughtful introductions.
                Meaningful connections.
              </p>

              <a
                className="btn gold full"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp <ArrowUpRight />
              </a>

              <SocialLinks />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
