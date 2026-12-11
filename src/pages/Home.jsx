
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Handshake,
} from "lucide-react";

import Eyebrow from "../components/common/Eyebrow";
import SocialLinks from "../components/common/SocialLinks";
import WhatsAppMiniForm from "../components/forms/WhatsAppMiniForm";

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

export default function Home() {
  const highlights = [
    [<ShieldCheck />, "Trusted Service"],
    [<Heart />, "Family Focused"],
    [<Handshake />, "Honest & Reliable"],
  ];

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero-banner">
        <div className="hero-shade" />

        <div className="hero-content">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={reveal}>
              <Eyebrow light>
                NIKKAHLY MARRIAGE BUREAU
              </Eyebrow>
            </motion.div>

            <motion.h1 variants={reveal}>
              Find Your
              <br />
              <em>Life Partner</em>
            </motion.h1>

            <motion.p variants={reveal}>
              WITH NIKKAHLY
            </motion.p>

            <motion.div variants={reveal}>
              <Link
                className="btn outline-gold"
                to="/about"
              >
                Explore More <ArrowRight />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="hero-caption">
          <span>01 — A THOUGHTFUL JOURNEY</span>
          <span>MADE WITH CARE, FOR FAMILIES</span>
        </div>

        <div className="hero-heart">
          <Heart />
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-strip">
        <div className="about-collage">
          <motion.img
            src="/rings-detail.jpg"
            alt="Wedding rings in a burgundy ring box"
            initial={{ opacity: 0, y: 35, rotate: -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          />

          <motion.img
            src="/lantern-detail.jpg"
            alt="Warm decorative wedding lantern"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.7 }}
          />

          <motion.img
            src="/flowers-detail.jpg"
            alt="Burgundy roses and white flowers"
            initial={{ opacity: 0, y: 35, rotate: 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 4 }}
            viewport={{ once: true }}
            transition={{ delay: 0.24, duration: 0.7 }}
          />
        </div>

        <div className="about-strip-copy">
          <Eyebrow>ABOUT NIKKAHLY</Eyebrow>

          <h2>
            A thoughtful start
            <br />
            to <em>something beautiful.</em>
          </h2>

          <p>
            A trusted marriage bureau, dedicated to
            helping families find the right match with
            care, respect and sincerity.
          </p>

          <Link className="btn wine" to="/about">
            Learn More <ArrowRight />
          </Link>
        </div>

        <div className="trust-points">
          {highlights.map(([icon, label], index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <span>{icon}</span>
              <b>{label}</b>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="home-contact">
        <div className="contact-decoration">
          <span>✦</span>
          <span>♡</span>
        </div>

        <motion.div
          className="home-contact-copy"
          initial="hidden"
          whileInView="show"
          variants={stagger}
          viewport={{ once: true }}
        >
          <motion.div variants={reveal}>
            <Eyebrow light>
              WE WOULD LOVE TO HEAR FROM YOU
            </Eyebrow>
          </motion.div>

          <motion.h2 variants={reveal}>
            Get in <em>Touch</em>
          </motion.h2>

          <motion.p variants={reveal}>
            Have a question or want to share an inquiry?
            <br />
            We'd love to hear from you.
          </motion.p>

          <motion.div variants={reveal}>
            <Link className="btn gold" to="/contact">
              Contact Us <ArrowRight />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="home-form-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <WhatsAppMiniForm />
        </motion.div>

        <div className="home-social">
          <b>Follow Us</b>
          <SocialLinks light />
          <span>Find us on social media</span>
        </div>
      </section>
    </main>
  );
}
