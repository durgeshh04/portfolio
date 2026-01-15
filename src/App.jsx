import React, { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";

import Toast from "./components/Toast";
import EliteCursor from "./components/EliteCursor";

// Sections
import Hero from "./sections/Hero";
import Summary from "./sections/Summary";
import CareerSnapshot from "./sections/CareerSnapshot";
import CoreCompetencies from "./sections/CoreCompetencies";
import Principles from "./sections/Principles";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Certifications from "./sections/Certifications";
import Achievements from "./sections/Achievements";

export default function App() {
  const formRef = useRef(null);
  const [toast, setToast] = useState(null);
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    if (!formRef.current || sending) return;

    setSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setToast({ type: "success", message: "Message sent successfully." });
          formRef.current.reset();
        },
        () => {
          setToast({ type: "error", message: "Failed to send message." });
        }
      )
      .finally(() => setSending(false));
  };

  return (
    <main className="bg-neutral-950 text-neutral-100 min-h-screen font-sans leading-relaxed relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
      <EliteCursor />

      <AnimatePresence>
        {toast && (
          <Toast
            type={toast.type}
            message={toast.message}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>

      <Hero />
      <Summary />
      <CareerSnapshot />
      <CoreCompetencies />
      <Principles />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Achievements/>
      <Education />

      <Contact formRef={formRef} sendEmail={sendEmail} sending={sending} />

      <Footer />
    </main>
  );
}
