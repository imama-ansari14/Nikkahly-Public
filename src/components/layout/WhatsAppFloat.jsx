
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "../../utils/whatsapp";

export default function WhatsAppFloat() {
  return (
    <motion.a
      className="wa-float"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nikkahly on WhatsApp"
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring" }}
      whileHover={{ scale: 1.08, y: -3 }}
    >
      <MessageCircle />
      <span>Chat with us</span>
    </motion.a>
  );
}
