import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Heart,
  ShieldCheck,
  Handshake,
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
          <img src="/rings-detail.jpg" alt="Wedding rings" />

          <img src="/flowers-detail.jpg" alt="Burgundy roses" />
        </motion.div>

        <motion.div
          className="story-copy"
          initial="hidden"
          whileInView="show"
          variants={stagger}
          viewport={{ once: true }}
        >
          <motion.div variants={reveal}></motion.div>

          <motion.h2 variants={reveal}>
            Because choosing a life partner is a{" "}
            <em>beautiful responsibility.</em>
          </motion.h2>

          <motion.p variants={reveal}>
            Nikkahly is a marriage bureau created around a simple belief:
            meaningful introductions should be handled with dignity, sincerity
            and care.
          </motion.p>

          <motion.p variants={reveal}>
            We understand that every individual and family has their own hopes,
            values and expectations. Our intention is to offer a respectful
            space where inquiries can begin and conversations can move forward
            thoughtfully.
          </motion.p>

          <motion.div className="signoff" variants={reveal}></motion.div>
        </motion.div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-[#f5eeea] px-5 py-20 md:px-10 md:py-28 lg:px-20">
        <div className="mx-auto max-w-7xl">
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

          <div className="relative mt-16 grid gap-7 md:grid-cols-3">
            {/* Connecting line on desktop */}
            <div className="absolute left-[16%] right-[16%] top-12 hidden h-px bg-[#d7ad62]/60 md:block" />

            {steps.map((step, index) => {
              const icons = [
                <Heart size={27} strokeWidth={1.3} />,
                <ShieldCheck size={27} strokeWidth={1.3} />,
                <Handshake size={27} strokeWidth={1.3} />,
              ];

              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  whileHover={{ y: -9 }}
                  className="group relative rounded-t-[150px] border border-[#d7ad62]/40 bg-[#fffaf6] px-7 pb-10 pt-12 text-center shadow-[0_12px_35px_rgba(53,7,25,0.04)] transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(53,7,25,0.12)] sm:px-10"
                >
                  {/* Number */}
                  <span className="absolute right-7 top-7 font-serif text-sm tracking-widest text-[#b28a50]">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#d7ad62]/70 bg-[#4b071e] text-[#e8c27f] shadow-lg transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#6f102e]">
                    {icons[index]}
                  </div>

                  <div className="mx-auto mb-6 mt-8 h-px w-12 bg-[#d7ad62] transition-all duration-500 group-hover:w-20" />

                  <h3 className="font-serif text-2xl text-[#4b071e]">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#82716c]">
                    {step.description}
                  </p>

                  <div className="mt-8 text-xs tracking-[0.3em] text-[#b28a50]">
                    NIKKAHLY
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div>
          <Eyebrow light>LET'S TAKE THE FIRST STEP</Eyebrow>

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
