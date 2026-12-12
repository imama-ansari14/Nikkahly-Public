
import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  ShieldCheck,
  ArrowUpRight,
  Send,
} from "lucide-react";

import Eyebrow from "../components/common/Eyebrow";
import PageHero from "../components/common/PageHero";
import SocialLinks from "../components/common/SocialLinks";

import {
  getWhatsAppUrl,
} from "../utils/whatsapp";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "",
    message: "",
  });

  const [error, setError] = useState("");

  function change(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function submit(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.message.trim()
    ) {
      setError(
        "Please complete your name, contact number and message."
      );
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

    window.open(
      getWhatsAppUrl(message),
      "_blank",
      "noopener,noreferrer"
    );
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
        {/* CONTACT INFORMATION */}
        <div className="contact-info">
          <Eyebrow>WE'RE HERE TO LISTEN</Eyebrow>

          <h2>
            Reach out.
            <br />
            <em>We're listening.</em>
          </h2>

          <p>
            Share a little about what you're looking
            for. Your message will open directly in
            WhatsApp, where you can send it to Nikkahly.
          </p>

          <a
            className="contact-line"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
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

          <a
            className="contact-line"
            href="tel:+923228806915"
          >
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
            <ShieldCheck />
            We value respectful communication and
            treat inquiries with care.
          </div>
        </div>

        {/* CONTACT FORM */}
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

          <p>
            Complete the details below and continue
            to WhatsApp.
          </p>

          <label>
            Your name <i>*</i>

            <input
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />
          </label>

          <label>
            Your contact number <i>*</i>

            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={change}
              placeholder="+92 3XX XXXXXXX"
              autoComplete="tel"
              required
            />
          </label>

          <label>
            I'm enquiring about

            <select
              name="type"
              value={form.type}
              onChange={change}
            >
              <option value="">Please select</option>
              <option>
                Marriage proposal for myself
              </option>
              <option>
                Marriage proposal for a family member
              </option>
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

          {error && (
            <div className="error" role="alert">
              {error}
            </div>
          )}

          <button
            className="btn wine submit"
            type="submit"
          >
            Continue to WhatsApp <Send />
          </button>

          <small className="form-note">
            <MessageCircle />
            WhatsApp opens with your message ready
            to send.
          </small>
        </motion.form>
      </section>

      <div className="contact-end">
        <MessageCircle />
        A meaningful conversation can be the start
        of something beautiful.
      </div>
    </main>
  );
}
