"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const form = e.currentTarget;
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setMessage("Message sent successfully!");
      form.reset();
    } catch (err) {
      console.error(err);
      setMessage("Failed to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white dark:bg-gray-700 p-8 rounded-xl shadow space-y-4 text-left"
    >
      <div>
        <label className="block text-sm font-medium mb-1 text-left">Name</label>
        <input
          name="user_name"
          className="w-full border border-gray-300 rounded-lg p-2 text-left placeholder:text-left"
          placeholder="Your name"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-left">
          Email
        </label>
        <input
          type="email"
          name="user_email"
          className="w-full border border-gray-300 rounded-lg p-2 text-left placeholder:text-left"
          placeholder="Your email"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-left">
          Message
        </label>
        <textarea
          name="message"
          className="w-full border border-gray-300 rounded-lg p-2 text-left placeholder:text-left"
          rows={5}
          placeholder="Your message"
          required
        />
      </div>

      <div className="flex justify-start">
        <button
          type="submit"
          disabled={loading}
          className=" cursor-pointer bg-primary text-white px-6 py-2 rounded-3xl"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </div>

      {message && <p className="text-left text-sm mt-2">{message}</p>}
    </form>
  );
}
