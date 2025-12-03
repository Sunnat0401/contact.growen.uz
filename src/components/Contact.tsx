import React, { useState } from "react";
import type { Language } from "../lib/i18n";
import { translations } from "../lib/i18n";

const validatePhone = (phone: string) => {
  if (!phone) return false;
  const cleaned = phone.replace(/\s+/g, "");
  return /^\+?\d{9,16}$/.test(cleaned);
};

interface ContactProps {
  lang: Language;
}

const Contact: React.FC<ContactProps> = ({ lang }) => {
  const t = translations[lang];
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<null | "success" | "error" | "telegram-error">(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setStatus(null);
  }

  async function sendToTelegram({ name, phone, message }: typeof formData) {
    const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    
    if (!BOT_TOKEN || !CHAT_ID) throw new Error("BOT_TOKEN or CHAT_ID is not set!");
    
    const txt = `#Contact\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const resp = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text: txt }),
      }
    );
    const json = await resp.json();
    if (!resp.ok || !json.ok) {
      throw new Error(json.description || "Telegram error");
    }
    return json;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name.trim() || !validatePhone(formData.phone) || !formData.message.trim()) {
      setStatus("error");
      return;
    }
    setIsSubmitting(true);
    try {
      await sendToTelegram(formData);
      setStatus("success");
      setFormData({ name: "", phone: "", message: "" });
    } catch (err) {
      console.error("Telegram error:", err);
      setStatus("telegram-error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
          {t.contact.name}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
          autoComplete="off"
          required
        />
      </div>
      
      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
          {t.contact.phone}
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
          autoComplete="off"
          required
          placeholder="+998901234567"
        />
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
          {t.contact.message}
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-colors"
          required
        />
      </div>
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? t.contact.sending : t.contact.send}
      </button>
      
      {status === "success" && (
        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
          <p className="text-center text-green-600 dark:text-green-400 font-medium">
            {t.contact.success}
          </p>
        </div>
      )}
      {status === "error" && (
        <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
          <p className="text-center text-red-600 dark:text-red-400">
            {t.contact.error}
          </p>
        </div>
      )}
      {status === "telegram-error" && (
        <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl">
          <p className="text-center text-yellow-600 dark:text-yellow-400">
            {t.contact.telegramError}
          </p>
        </div>
      )}
    </form>
  );
};

export default Contact;