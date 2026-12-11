
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Heart,
} from "lucide-react";

import Eyebrow from "../components/common/Eyebrow";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";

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

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.13 },
  },
};

const steps = [
  {
    number: "01",
    title: "We listen",
    description:
      "We begin by understanding your preferences, expectations and what matters to you.",
  },
  {
    number: "02",
    title: "We approach thoughtfully",
    description:
      "We handle inquiries with sensitivity and respect for the people and families involved.",
  },
  {
    number: "03",
    title: "We support introductions",
    description:
      "We aim to make exploring a suitable match feel more considered and comfortable.",
  },
];

export default function About() {
  return (
    <main>
      <PageHero
        tag="OUR STORY"
        title={
          <>
            A more thoughtful
            <br />
            <em>way to begin.</em>
          </>
        }
        desc="Getting to know someone is meaningful. The journey deserves care, respect and understanding."
      />

      {/* STORY */}
      <section className="story">
        <motion.div
          className="story-gallery"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/rings-detail.jpg"
            alt="Wedding rings"
          />

          <img
            src="/flowers-detail.jpg"
            alt="Burgundy roses"
          />

          <span>THE NIKKAHLY APPROACH</span>
        </motion.div>

        <motion.div
          className="story-copy"
          initial="hidden"
          whileInView="show"
          variants={stagger}
          viewport={{ once: true }}
        >
          <motion.div variants={reveal}>
            <Eyebrow>THE HEART OF NIKKAHLY</Eyebrow>
          </motion.div>

          <motion.h2 variants={reveal}>
            Because choosing a life partner is a{" "}
            <em>beautiful responsibility.</em>
          </motion.h2>

          <motion.p variants={reveal}>
            Nikkahly is a marriage bureau created around
            a simple belief: meaningful introductions
            should be handled with dignity, sincerity
            and care.
          </motion.p>

          <motion.p variants={reveal}>
            We understand that every individual and
            family has their own hopes, values and
            expectations. Our intention is to offer a
            respectful space where inquiries can begin
            and conversations can move forward
            thoughtfully.
          </motion.p>

          <motion.div
            className="signoff"
            variants={reveal}
          >
            <Heart />
            With care, from Nikkahly
          </motion.div>
        </motion.div>
      </section>

      {/* PROCESS */}
      <section className="process">
        <SectionHeading
          tag="HOW WE APPROACH IT"
          title={
            <>
              A journey guided by
              <br />
              <em>thoughtfulness.</em>
            </>
          }
          desc="A simple, personal approach — with respect at its heart."
        />

        <div className="steps">
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              initial="hidden"
              whileInView="show"
              variants={reveal}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <small>{step.number}</small>

              <div className="step-heart">
                <Heart />
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div>
          <Eyebrow light>
            LET'S TAKE THE FIRST STEP
          </Eyebrow>

          <h2>
            We would be happy
            <br />
            to hear from you.
          </h2>
        </div>

        <Link className="btn gold" to="/contact">
          Contact Nikkahly <ArrowUpRight />
        </Link>
      </section>
    </main>
  );
}
