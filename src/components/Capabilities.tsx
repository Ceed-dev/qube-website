"use client";

import { motion } from "framer-motion";

const rows = [
  {
    label: "Languages",
    value:
      "Hindi, Bengali, Odia, Tamil, Kannada, Gujarati, Punjabi, Marathi, Nepali, Bhojpuri, Assamese, Manipuri, English — 13 languages across all major Indian regions.",
  },
  {
    label: "Project Start",
    value: "Ready to begin within 1-2 weeks of project brief and sample approval.",
  },
  {
    label: "Pilot",
    value: "Start with a 5-hour pilot of your task, in your format, delivered in 7 days.",
  },
  {
    label: "Volume",
    value: "Scale up to 10,000+ approved hours per month across household, commercial and industrial sites.",
  },
  {
    label: "Rigs",
    value: "Mono RGB (iPhone, GoPro) and calibrated stereo head rigs. Delivered raw or as MCAP.",
  },
];

export default function Capabilities() {
  return (
    <section className="py-24 px-6 border-b border-divider">
      <div className="max-w-4xl mx-auto">
        <div className="border border-divider rounded-xl overflow-hidden">
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className={`flex flex-col md:flex-row md:items-center gap-2 md:gap-8 px-6 py-6 ${
                i % 2 === 1 ? "bg-orange-light/40" : "bg-white"
              } ${i !== rows.length - 1 ? "border-b border-divider" : ""}`}
            >
              <p className="font-bold text-ink w-full md:w-40 shrink-0">{row.label}</p>
              <p className="text-muted leading-relaxed">{row.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
