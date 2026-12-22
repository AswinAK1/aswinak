import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { fadeUp } from "../../utils/animations";
import { profile } from "../../utils/profile";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const canSubmit = name.trim().length > 0 && message.trim().length > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;

    const text = `Hi Aswin, I’m ${name.trim()}.\n\n${message.trim()}`;
    window.open(`${profile.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <motion.form variants={fadeUp} onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="cf-name" className="sr-only">
          Your name
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          autoComplete="name"
          required
          className="w-full rounded-xl border border-background/25 bg-transparent px-4 py-3 text-sm text-background placeholder:text-background/40 outline-none focus:border-background/60 transition-colors"
        />
      </div>

      <div>
        <label htmlFor="cf-message" className="sr-only">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="What would you like to talk about?"
          rows={4}
          required
          className="w-full resize-none rounded-xl border border-background/25 bg-transparent px-4 py-3 text-sm text-background placeholder:text-background/40 outline-none focus:border-background/60 transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-background text-foreground px-6 py-3 text-sm font-medium transition-all hover:scale-[1.02] disabled:opacity-40 disabled:hover:scale-100 disabled:cursor-not-allowed cursor-pointer"
      >
        Continue to WhatsApp
        <Send size={15} aria-hidden="true" />
      </button>
    </motion.form>
  );
}
