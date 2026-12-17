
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

export default function PageHero({ tag, title, desc }) {
  const currentPage =
    tag === "GET IN TOUCH" ? "Contact" : "About";

  return (
    <section className="page-hero">
      <motion.div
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
      
    </section>
  );
}
