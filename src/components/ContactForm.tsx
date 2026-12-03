"use client";
import { content } from "@/data/content";

// Ouvre l'application de messagerie avec le message pré-rempli
export default function ContactForm() {
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${content.contact.email}?subject=${encodeURIComponent("Contact depuis le portfolio")}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form onSubmit={send} className="form">
      <label>
        <span>Nom</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        <span>E-mail</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" required rows={5} />
      </label>
      <button type="submit" className="btn primary">Envoyer</button>
    </form>
  );
}
