import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "../../utils/whatsapp";

export default function WhatsAppMiniForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  function update(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function submit(event) {
    event.preventDefault();

    const message = [
      "Assalam o Alaikum, I would like to enquire about Nikkahly Marriage Bureau.",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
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
          type="tel"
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
        <MessageCircle />
        Send Inquiry on WhatsApp
      </button>

      <small>
        WhatsApp opens with your inquiry ready to send.
      </small>
    </form>
  );
}
