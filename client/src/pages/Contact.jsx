import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap.js";
import api from "../api/axios.js";
import { FARM } from "../config.js";

const info = [
  { icon: "📍", label: "Address", value: FARM.address },
  { icon: "📞", label: "Phone", value: FARM.phone },
  { icon: "✉️", label: "Email", value: FARM.email },
];

export default function Contact() {
  const root = useRef(null);
  const reduced = prefersReducedMotion();
  const [whatsappLink, setWhatsappLink] = useState(null);

  // WhatsApp link comes from the backend .env (ADMIN_WHATSAPP_NUMBER), same as the About page
  useEffect(() => {
    api
      .get("/contact/info")
      .then((res) => setWhatsappLink(res.data.whatsappLink))
      .catch(() => {});
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Title drops in, the video slides from the left, the info cards slide from the right
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".c-title", { opacity: 0, y: -30, duration: 0.8 })
        .from(".c-video", { opacity: 0, x: -70, duration: 0.9 }, "-=0.5")
        .from(".c-info", { opacity: 0, x: 70, duration: 0.8, stagger: 0.15 }, "-=0.7");

      // The map block grows in when you scroll to it
      gsap.from(".c-map", {
        opacity: 0,
        scale: 0.9,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".c-map", start: "top 92%", once: true },
      });
    },
    { scope: root }
  );

  // The icon wiggles when the mouse enters an info card
  const wiggle = contextSafe((e) => {
    if (prefersReducedMotion()) return;
    const icon = e.currentTarget.querySelector(".c-icon");
    gsap.fromTo(icon, { rotation: -20, scale: 1.25 }, { rotation: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.3)" });
  });

  return (
    <div ref={root} className="page-container">
      <h1 className="c-title section-title mb-8 text-center">Contact Us</h1>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Video (file is in the public folder: /public/fish_tank.mp4) */}
        <section className="c-video glass-panel overflow-hidden p-0">
          <video
            src="/fish_tank.mp4"
            className="h-full min-h-[320px] w-full object-cover"
            autoPlay={!reduced}
            muted
            loop
            playsInline
            controls={reduced}
            preload="metadata"
            aria-label="Fish tank video"
          />
        </section>

        {/* Details and map */}
        <section className="space-y-5">
          {info.map((i) => (
            <div key={i.label} onMouseEnter={wiggle} className="c-info glass-panel flex items-center gap-4 p-5">
              <span className="c-icon inline-block text-3xl">{i.icon}</span>
              <div>
                <p className="text-sm text-white/50">{i.label}</p>
                <p className="font-semibold">{i.value}</p>
              </div>
            </div>
          ))}

          {/* Google Maps embed */}
          <div className="c-map glass-panel h-64 overflow-hidden p-0">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126587.49817504479!2d80.27537716911748!3d7.480782913168335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3398ab06be8b9%3A0x1f90e4e71e885052!2sKurunegala!5e0!3m2!1sen!2slk!4v1792779408654!5m2!1sen!2slk"
              className="h-full w-full"
              loading="lazy"
              title="Farm location"
            />
          </div>
        </section>
      </div>

      {/* Fixed WhatsApp button, bottom-right corner */}
      {whatsappLink && (
        <div className="group fixed bottom-6 right-6 z-50">
          {/* soft pulsing ring behind the button (stops on hover) */}
          <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping group-hover:hidden motion-reduce:animate-none" />

          <a
            href={`${whatsappLink}?text=${encodeURIComponent("Hello! I have a question about your fish.")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="relative flex h-14 items-center overflow-hidden rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-emerald-400/60 motion-reduce:transition-none"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center">
              <FaWhatsapp size={32} className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            </span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[170px] group-hover:pr-5 group-hover:opacity-100">
              Chat with us
            </span>
          </a>
        </div>
      )}
    </div>
  );
}