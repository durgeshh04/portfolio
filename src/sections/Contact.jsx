import Section from "../components/Section";

export default function Contact({ formRef, sendEmail, sending }) {
  return (
    <Section title="Contact">
      <p className="text-neutral-400 mb-6 max-w-2xl">
        If you’re looking for a reliable backend developer, let’s connect.
      </p>

      <form
        ref={formRef}
        onSubmit={sendEmail}
        className="space-y-4 max-w-2xl w-full"
      >
        <input
          aria-label="Name"
          name="user_name"
          required
          className="w-full p-3 bg-neutral-900 border border-white/10 rounded"
          placeholder="Name"
        />

        <input
          aria-label="Email"
          name="user_email"
          required
          type="email"
          className="w-full p-3 bg-neutral-900 border border-white/10 rounded"
          placeholder="Email"
        />

        <textarea
          aria-label="Message"
          name="message"
          required
          className="w-full p-3 bg-neutral-900 border border-white/10 rounded"
          rows={5}
          placeholder="Message"
        />

        <button
          disabled={sending}
          type="submit"
          className="border border-white/20 px-6 py-3 rounded hover:bg-white hover:text-black transition w-full sm:w-auto"
        >
          {sending ? "Sending..." : "Send Message"}
        </button>
      </form>
    </Section>
  );
}
