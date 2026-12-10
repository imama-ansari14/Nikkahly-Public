
import { Link } from "react-router-dom";
import SocialLinks from "../common/SocialLinks";
import { getWhatsAppUrl } from "../../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-wordmark">
            Nikkahly
          </span>

          <p>
            Thoughtful introductions.
            <br />
            Meaningful connections.
          </p>

          <SocialLinks light />
        </div>

        <div>
          <b>EXPLORE</b>
          <Link to="/">Home</Link>
          <Link to="/about">About Nikkahly</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <b>GET IN TOUCH</b>

          <a href="tel:+923228806915">
            +92 322 8806915
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp us
          </a>

          <a
            href="https://www.instagram.com/nikkah.ly/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61592217392040"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
        </div>
      </div>

      <div className="copyright">
        <span>
          © {new Date().getFullYear()} Nikkahly Marriage Bureau.
          All rights reserved.
        </span>

        <span>Made with care ♡</span>
      </div>
    </footer>
  );
}
