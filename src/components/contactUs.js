import React, { useState } from "react";
import { FiMail, FiPhone, FiMapPin ,FiLoader } from "react-icons/fi";
import { submitContactForm } from "./Services/apiService";
export default function ContactDarkNeon({ id }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [fade, setFade] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setFade(false);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        description: form.message,
      };

      await submitContactForm(payload);

      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });

      // Start fade-out after 1.5 sec
      setTimeout(() => setFade(true), 1500);

      // Fully remove message after fade animation
      setTimeout(() => setStatus(null), 2200);
    } catch {
      setStatus("error");

      setTimeout(() => setFade(true), 1500);
      setTimeout(() => setStatus(null), 2200);
    }
  }

  return (
    <section id={id} className="flex items-center justify-center min-h-screen p-6 text-white bg-gradient-to-br from-gray-900 via-gray-950 to-black">
      <div className="grid w-full max-w-6xl gap-10 md:grid-cols-2">
        {/* Left - Contact Info */}
        {/* Left - Contact Info */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-3xl font-bold text-cyan-400">Get in Touch</h2>
          <p className="max-w-md text-gray-400">
            Have a question or want to collaborate? Reach out — we’re always
            happy to chat.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <a
                href="mailto:hello@printeverest.in"
                className="p-3 rounded-lg border border-cyan-400 bg-cyan-900/20 shadow-[0_4px_15px_cyan] transform hover:scale-110 transition duration-300"
                aria-label="Send email to hello@printeverest.in"
              >
                <FiMail className="w-5 h-5 text-cyan-400" />
              </a>
              <div>
                <p className="text-sm text-gray-400"></p>
                <p className="font-medium text-white">hello@printeverest.in</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-3 rounded-lg border border-purple-400 bg-purple-900/20 shadow-[0_4px_15px_purple] transform hover:scale-110 transition duration-300">
                <a href="tel:+919164794919" aria-label="Call +91 9164794919">
                  <FiPhone className="w-5 h-5 text-purple-400" />
                </a>
              </div>
              <div>
                <p className="text-sm text-gray-400"></p>
                <p className="font-medium text-white">+91 9164794919</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <a
                href="https://www.google.com/search?sca_esv=b51a820206a0f7d2&sxsrf=ANbL-n7wrjmHT0zQc0QtHmto-9s5rhfFKA:1769528147021&kgmid=/g/11ld8w0_gt&q=PrintEverest&shem=bdsle,ptotple,shrtsdl&shndl=30&source=sh/x/loc/uni/m1/1&kgs=97366d8e9385707f&utm_source=bdsle,ptotple,shrtsdl,sh/x/loc/uni/m1/1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-pink-400 bg-pink-900/20 shadow-[0_4px_15px_pink] transform hover:scale-110 transition duration-300"
              >
                <FiMapPin className="w-5 h-5 text-pink-400" />
              </a>
              <div>
                <p className="text-sm text-gray-400"></p>
                <p className="font-medium text-white">
                  Bengaluru, Karnataka 560066
                </p>
              </div>
            </div>
          </div>
        </div>
{status === "sending" && (
  <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 rounded-2xl">
    <FiLoader className="w-10 h-10 text-cyan-400 animate-spin" />
  </div>
)}
        {/* Right - Contact Form */}
       <form
  onSubmit={handleSubmit}
  className="relative p-6 space-y-4 border border-gray-700 shadow-lg bg-gray-800/50 rounded-2xl backdrop-blur-md"
>
          <h3 className="mb-4 text-2xl font-semibold text-white">
            Send a Message
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-400">
                Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-4 py-2 mt-1 text-white bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-2 mt-1 text-white bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">
              Phone
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="phone (optional)"
              className="w-full px-4 py-2 mt-1 text-white bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">
              Message
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Your message..."
              className="w-full px-4 py-2 mt-1 text-white bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <button
  type="submit"
  disabled={status === "sending"}
  className="w-full py-2.5 mt-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 text-black font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-60 flex items-center justify-center gap-2"
>
  {status === "sending" ? (
    <>
      <FiLoader className="w-5 h-5 animate-spin" />
      Sending...
    </>
  ) : (
    "Send Message"
  )}
</button>

          {status === "success" && (
            <p
              className={`text-green-400 text-center mt-3 transition-opacity duration-700 ${fade ? "opacity-0" : "opacity-100"}`}
            >
              Message sent!
            </p>
          )}

          {status === "error" && (
            <p
              className={`text-red-400 text-center mt-3 transition-opacity duration-700 ${fade ? "opacity-0" : "opacity-100"}`}
            >
              Error sending message.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
