
import { motion } from "framer-motion";
import Eyebrow from "./Eyebrow";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function SectionHeading({
  tag,
  title,
  desc,
  light = false,
}) {
  return (
    <motion.div
      className={`heading ${light ? "heading-light" : ""}`}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <Eyebrow light={light}>{tag}</Eyebrow>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </motion.div>
  );
}
