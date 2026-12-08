
import { Instagram, Facebook } from "lucide-react";
import {
  INSTAGRAM_URL,
  FACEBOOK_URL,
} from "../../utils/whatsapp";

export default function SocialLinks({ light = false }) {
  return (
    <div className={`social-links ${light ? "light" : ""}`}>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nikkahly on Instagram"
      >
        <Instagram />
      </a>

      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nikkahly on Facebook"
      >
        <Facebook />
      </a>
    </div>
  );
}
