import React, { useEffect, useState } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Heart,
  ShieldCheck,
  Users,
  MessageCircle,
  Phone,
  Send,
  Instagram,
  Facebook,
  Handshake,
  ChevronRight,
} from "lucide-react";

const NUMBER = "923228806915";
const INSTAGRAM = "https://www.instagram.com/nikkah.ly/";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61592217392040";
const wa = (
  message = "Assalam o Alaikum, I would like to enquire about Nikkahly Marriage Bureau.",
) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.13 } } };
const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

function SocialLinks({ light = false }) {
  return (
    <div className={`social-links ${light ? "light" : ""}`}>
      <a
        href={INSTAGRAM}
        target="_blank"
        rel="noreferrer"
        aria-label="Nikkahly on Instagram"
      >
        <Instagram />
      </a>
      <a
        href={FACEBOOK}
        target="_blank"
        rel="noreferrer"
        aria-label="Nikkahly on Facebook"
      >
        <Facebook />
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);
  return (
    <>
      <header className="header">
        <div className="nav">
          <Link to="/" className="brand" aria-label="Nikkahly home">
            <img src="/nikkahly-logo.png" alt="Nikkahly Marriage Bureau" />
          </Link>
          <nav aria-label="Main navigation">
            {links.map(([to, label]) => (
              <NavLink end={to === "/"} to={to} key={to}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-right">
            <SocialLinks light />
            <span className="nav-divider" />
            <Link className="nav-cta" to="/contact">
              Get in Touch <ArrowRight />
            </Link>
          </div>
          <button
            className="menu"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className="shade"
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="sidebar"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
            >
              <div className="side-top">
                <span className="side-wordmark">Nikkahly</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X />
                </button>
              </div>
              <span className="eyebrow">A MEANINGFUL BEGINNING</span>
              {links.map(([to, label], i) => (
                <NavLink end={to === "/"} to={to} key={to}>
                  <small>0{i + 1}</small>
                  {label}
                  <ChevronRight />
                </NavLink>
              ))}
              <div className="side-bottom">
                <p>Thoughtful introductions. Meaningful connections.</p>
                <a
                  className="btn gold full"
                  href={wa()}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp <ArrowUpRight />
                </a>
                <SocialLinks />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-wordmark">Nikkahly</span>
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
          <a href="tel:+923228806915">+92 322 8806915</a>
          <a href={wa()} target="_blank" rel="noreferrer">
            WhatsApp us
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={FACEBOOK} target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} Nikkahly Marriage Bureau. All rights
        reserved.<span>Made with care ♡</span>
      </div>
    </footer>
  );
}

function FloatWA() {
  return (
    <motion.a
      className="wa-float"
      href={wa()}
      target="_blank"
      rel="noreferrer"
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
function Eyebrow({ children, light = false }) {
  return (
    <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <i />
      {children}
      <i />
    </span>
  );
}
function SectionHeading({ tag, title, desc, light = false }) {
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

function WhatsAppMiniForm() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    const text = [
      "Assalam o Alaikum, I would like to enquire about Nikkahly Marriage Bureau.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Message: ${form.message}`,
      "",
      "Sent through the Nikkahly website.",
    ].join("\n");
    window.open(wa(text), "_blank", "noopener,noreferrer");
  };
  return (
    <form className="mini-form" onSubmit={submit}>
      <label>
        <span className="sr-only">Your name</span>
        <input
          name="name"
          value={form.name}
          onChange={update}
          placeholder="Your Name"
          required
        />
      </label>
      <label>
        <span className="sr-only">Your phone number</span>
        <input
          name="phone"
          value={form.phone}
          onChange={update}
          placeholder="Your Phone Number"
          required
        />
      </label>
      <label>
        <span className="sr-only">Your message</span>
        <textarea
          name="message"
          value={form.message}
          onChange={update}
          placeholder="Your Message..."
          rows="3"
          required
        />
      </label>
      <button className="btn wine" type="submit">
        <MessageCircle /> Send Inquiry on WhatsApp
      </button>
      <small>WhatsApp opens with your inquiry ready to send.</small>
    </form>
  );
}

function Home() {
  const highlights = [
    [<ShieldCheck />, "Trusted Service"],
    [<Heart />, "Family Focused"],
    [<Handshake />, "Honest & Reliable"],
  ];
  return (
    <main className="home">
      <section className="hero-banner">
        <div className="hero-shade" />
        <div className="hero-content">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={reveal}>
              <Eyebrow light>NIKKAHLY MARRIAGE BUREAU</Eyebrow>
            </motion.div>
            <motion.h1 variants={reveal}>
              Find Your
              <br />
              <em>Life Partner</em>
            </motion.h1>
            <motion.p variants={reveal}>WITH NIKKAHLY</motion.p>
            <motion.div variants={reveal}>
              <Link className="btn outline-gold" to="/about">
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
            A trusted marriage bureau, dedicated to helping families find the
            right match with care, respect and sincerity.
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
            <Eyebrow light>WE WOULD LOVE TO HEAR FROM YOU</Eyebrow>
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

function PageHero({ tag, title, desc }) {
  return (
    <section className="page-hero">
      <motion.div initial="hidden" animate="show" variants={stagger}>
        <motion.div variants={reveal}>
          <Eyebrow>{tag}</Eyebrow>
        </motion.div>
        <motion.h1 variants={reveal}>{title}</motion.h1>
        <motion.p variants={reveal}>{desc}</motion.p>
        <motion.div className="crumb" variants={reveal}>
          <Link to="/">Home</Link>
          <ChevronRight />
          {tag === "GET IN TOUCH" ? "Contact" : "About"}
        </motion.div>
      </motion.div>
    </section>
  );
}

function About() {
  const steps = [
    [
      "01",
      "We listen",
      "We begin by understanding your preferences, expectations and what matters to you.",
    ],
    [
      "02",
      "We approach thoughtfully",
      "We handle inquiries with sensitivity and respect for the people and families involved.",
    ],
    [
      "03",
      "We support introductions",
      "We aim to make exploring a suitable match feel more considered and comfortable.",
    ],
  ];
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
      <section className="story">
        <div className="story-gallery">
          <img src="/rings-detail.jpg" alt="Wedding rings" />
          <img src="/flowers-detail.jpg" alt="Burgundy roses" />
          <span>THE NIKKAHLY APPROACH</span>
        </div>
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
          <motion.div className="signoff" variants={reveal}>
            <Heart /> With care, from Nikkahly
          </motion.div>
        </motion.div>
      </section>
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
          {steps.map(([n, title, desc], i) => (
            <motion.article
              key={n}
              initial="hidden"
              whileInView="show"
              variants={reveal}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <small>{n}</small>
              <div className="step-heart">
                <Heart />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </motion.article>
          ))}
        </div>
      </section>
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

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "",
    message: "",
  });
  const [error, setError] = useState("");
  const change = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError("Please complete your name, contact number and message.");
      return;
    }
    setError("");
    const message = [
      "Assalam o Alaikum, I would like to enquire about Nikkahly Marriage Bureau.",
      "",
      `Name: ${form.name.trim()}`,
      `Contact number: ${form.phone.trim()}`,
      `Inquiry about: ${form.type || "Marriage introduction"}`,
      `Message: ${form.message.trim()}`,
      "",
      "Sent through the Nikkahly website.",
    ].join("\n");
    window.open(wa(message), "_blank", "noopener,noreferrer");
  }
  return (
    <main>
      <PageHero
        tag="GET IN TOUCH"
        title={
          <>
            Let's begin with
            <br />
            <em>a conversation.</em>
          </>
        }
        desc="Have a question or wish to make an inquiry? We would be glad to hear from you."
      />
      <section className="contact">
        <div className="contact-info">
          <Eyebrow>WE'RE HERE TO LISTEN</Eyebrow>
          <h2>
            Reach out.
            <br />
            <em>We're listening.</em>
          </h2>
          <p>
            Share a little about what you're looking for. Your message will open
            directly in WhatsApp, where you can send it to Nikkahly.
          </p>
          <a
            className="contact-line"
            href="https://wa.me/923228806915"
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <MessageCircle />
            </span>
            <div>
              <small>WHATSAPP</small>
              <b>+92 322 8806915</b>
            </div>
            <ArrowUpRight />
          </a>
          <a className="contact-line" href="tel:+923228806915">
            <span>
              <Phone />
            </span>
            <div>
              <small>CALL US</small>
              <b>+92 322 8806915</b>
            </div>
            <ArrowUpRight />
          </a>
          <div className="contact-social">
            <b>FOLLOW NIKKAHLY</b>
            <SocialLinks />
          </div>
          <div className="privacy">
            <ShieldCheck /> We value respectful communication and treat
            inquiries with care.
          </div>
        </div>
        <motion.form
          className="form"
          onSubmit={submit}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <Eyebrow>SEND AN INQUIRY</Eyebrow>
          <h3>Tell us how we can help.</h3>
          <p>Complete the details below and continue to WhatsApp.</p>
          <label>
            Your name <i>*</i>
            <input
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Enter your full name"
              required
            />
          </label>
          <label>
            Your contact number <i>*</i>
            <input
              name="phone"
              value={form.phone}
              onChange={change}
              placeholder="+92 3XX XXXXXXX"
              required
            />
          </label>
          <label>
            I'm enquiring about
            <select name="type" value={form.type} onChange={change}>
              <option value="">Please select</option>
              <option>Marriage proposal for myself</option>
              <option>Marriage proposal for a family member</option>
              <option>General information</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Your message <i>*</i>
            <textarea
              name="message"
              value={form.message}
              onChange={change}
              placeholder="Share a little about your inquiry..."
              rows="5"
              required
            />
          </label>
          {error && <div className="error">{error}</div>}
          <button className="btn wine submit" type="submit">
            Continue to WhatsApp <Send />
          </button>
          <small className="form-note">
            <MessageCircle /> WhatsApp opens with your message ready to send.
          </small>
        </motion.form>
      </section>
      <div className="contact-end">
        <Heart /> A meaningful conversation can be the start of something
        beautiful.
      </div>
    </main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);
  return (
    <>
      <Header />
      <AnimatedRoutes />
      <Footer />
      <FloatWA />
    </>
  );
}
