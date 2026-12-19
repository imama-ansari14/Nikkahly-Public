
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Eyebrow from "./Eyebrow";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

export default function PageHero({ tag, title, desc, image = "/hero-couple.jpg" }) {
  const currentPage =
    tag === "GET IN TOUCH" ? "Contact" : "About";

  return (
    <section className="page-hero">
      {/* LEFT SIDE - TEXT */}
      <motion.div
        className="page-hero-content"
        initial="hidden"
        animate="show"
        variants={stagger}
      >
        <motion.div variants={reveal}>
          <Eyebrow>{tag}</Eyebrow>
        </motion.div>

        <motion.h1 variants={reveal}>
          {title}
        </motion.h1>

        <motion.p variants={reveal}>
          {desc}
        </motion.p>

        <motion.div className="crumb" variants={reveal}>
          <Link to="/">Home</Link>
          <ChevronRight />
          {currentPage}
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE - CIRCULAR IMAGE */}
      <motion.div
        className="page-hero-image"
        initial={{ opacity: 0, scale: 0.92, x: 25 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <img
          src={image}
          alt="Nikkahly wedding"
        />
      </motion.div>
    </section>
  );
}
