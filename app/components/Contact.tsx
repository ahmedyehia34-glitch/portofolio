"use client";

export default function Contact() {
  return (
    <section className="w-full py-24 px-6 bg-black border-t border-white/10">

      <div className="max-w-3xl mx-auto text-center space-y-10">

        <h2 className="text-3xl md:text-5xl font-bold">
          Let’s Work Together
        </h2>

        <p className="text-gray-400">
          Got a project? I can help you build it 🚀
        </p>

        {/* FORM */}
        <form
          action="https://formspree.io/f/YOUR_FORM_ID"
          method="POST"
          className="flex flex-col gap-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            className="p-3 rounded-lg bg-white/5 border border-white/10 text-white"
            required
          />

          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full hover:opacity-80 transition"
          >
            Send Message
          </button>

        </form>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/201080054299"
          target="_blank"
          className="inline-block mt-4 text-green-400 hover:text-green-300"
        >
          Or contact me on WhatsApp →
        </a>

      </div>

    </section>
  );
}