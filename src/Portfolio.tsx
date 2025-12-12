// --- Portfolio v2.0 — Apple‑Style, Medium Animations, Dark Mode, Rounded Rectangle Photo ---
// Tailwind v4 compatible + Framer Motion + Clean Apple aesthetic
// IMPORTANT: Requires: npm install framer-motion lucide-react
// Tailwind v4: index.css must contain @import "tailwindcss";
// vite.config.ts must include tailwindcss() plugin

import { useState, useEffect } from "react";
import type { ChangeEvent } from "react";

import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  Image as ImageIcon,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [accent, setAccent] = useState("from-[#e1e1e1] to-[#ffffff]");

  useEffect(() => {
    const saved = localStorage.getItem("portfolio_photo");
    if (saved) setPhoto(saved);
    const savedTheme = localStorage.getItem("portfolio_dark");
    if (savedTheme) setDark(savedTheme === "true");
  }, []);

  function onPhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = ev.target?.result as string;
      setPhoto(img);
      localStorage.setItem("portfolio_photo", img);
    };
    reader.readAsDataURL(file);
  }

  const profile = {
    name: "K Sai Bhuvan Aditya",
    title: "Aspiring Full-Stack & LLM Engineer",
    email: "ksaibhuvanaditya@gmail.com",
    phone: "+91 7671968131",
    linkedin: "https://www.linkedin.com/in/ksaibhuvanaditya",
    github: "https://github.com/bhuvanaditya",
    website: "https://laharikarrotuportfolio.site",
  };

  return (
    <div className={`${dark ? "dark bg-black text-white" : "bg-[#f5f5f7] text-black"} min-h-screen transition-colors duration-500`}>      
      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-10">

        {/* LEFT SIDEBAR – Apple Card */}
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-80 h-fit sticky top-10 rounded-2xl shadow-xl backdrop-blur-xl p-8 border border-white/20 bg-white/70 dark:bg-white/10"
        >
          {/* Profile Photo */}
          <div
            className={`mx-auto w-44 h-56 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br ${accent} flex items-center justify-center`}
          >
            {photo ? (
              <img src={photo} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center opacity-70">
                <ImageIcon size={40} />
                <p className="text-sm mt-1">Upload Photo</p>
              </div>
            )}
          </div>

          {/* Upload & Remove */}
          <div className="flex justify-center gap-3 mt-4">
            <label className="px-3 py-2 bg-gray-200 dark:bg-white/20 rounded-xl cursor-pointer text-sm">
              <input type="file" accept="image/*" onChange={onPhoto} className="hidden" />
              Change Photo
            </label>
            {photo && (
              <button
                onClick={() => {
                  setPhoto(null);
                  localStorage.removeItem("portfolio_photo");
                }}
                className="px-3 py-2 bg-red-200 text-red-700 dark:bg-red-600 dark:text-white rounded-xl text-sm"
              >
                Remove
              </button>
            )}
          </div>

          {/* Theme Toggle */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => {
                setDark(!dark);
                localStorage.setItem("portfolio_dark", (!dark).toString());
              }}
              className="px-4 py-2 rounded-xl bg-gray-300 dark:bg-white/20 text-sm"
            >
              {dark ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          {/* Accent Options */}
          <div className="flex justify-center gap-3 mt-4">
            {[
              "from-[#e1e1e1] to-[#ffffff]",
              "from-[#d6eaff] to-[#ffffff]",
              "from-[#ffe3d6] to-[#ffffff]",
            ].map(c => (
              <button
                key={c}
                onClick={() => setAccent(c)}
                className={`w-7 h-7 rounded-full bg-gradient-to-br ${c} border border-black/10 dark:border-white/30`}
              />
            ))}
          </div>

          {/* Name */}
          <h1 className="text-2xl font-semibold mt-6 text-center">{profile.name}</h1>
          <p className="text-center text-sm opacity-80 mt-1">{profile.title}</p>

          {/* Contact */}
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-2"><Mail size={16} /> {profile.email}</div>
            <div className="flex items-center gap-2"><Phone size={16} /> {profile.phone}</div>
            <div className="flex items-center gap-2"><Linkedin size={16} /> <a href={profile.linkedin} target="_blank">LinkedIn</a></div>
            <div className="flex items-center gap-2"><Github size={16} /> <a href={profile.github} target="_blank">GitHub</a></div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm flex items-center justify-center gap-2"><Download size={16} />Resume</button>
            <button onClick={() => window.print()} className="px-3 py-2 rounded-xl border text-sm">Print</button>
          </div>
        </motion.aside>

        {/* MAIN CONTENT */}
        <motion.main
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-10"
        >
          {/* SUMMARY */}
          <section className="rounded-3xl p-8 shadow-xl bg-white/70 dark:bg-white/10 backdrop-blur-xl border border-white/20">
            <h2 className="text-xl font-semibold">Summary</h2>
            <p className="mt-3 opacity-80 leading-relaxed">
              Aspiring developer with a solid foundation in coding and LLM/agent engineering.
              Eager to contribute in software development, build impactful applications, and deliver production-quality systems.
            </p>
          </section>

          {/* EDUCATION + SKILLS */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* EDUCATION */}
            <div className="rounded-3xl p-8 shadow-xl bg-white/70 dark:bg-white/10 backdrop-blur-xl border border-white/20">
              <h3 className="text-lg font-semibold mb-4">Education</h3>
              {[
                {
                  school: "GMR Institute of Technology",
                  degree: "B.Tech, Electronics and Communication Engineering",
                  period: "June 2020 - May 2024",
                },
                {
                  school: "Sri Chaitanya Junior College",
                  degree: "MPC Stream",
                  period: "May 2018 - April 2020",
                },
                {
                  school: "M.P & E.V E.M School",
                  degree: "10th",
                  period: "June 2017 - May 2018",
                },
              ].map((ed, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/20 mt-3">
                  <div className="flex justify-between"><strong>{ed.school}</strong> <span className="text-xs opacity-70">{ed.period}</span></div>
                  <p className="text-sm opacity-80 mt-1">{ed.degree}</p>
                </div>
              ))}
            </div>

            {/* SKILLS */}
            <div className="rounded-3xl p-8 shadow-xl bg-white/70 dark:bg-white/10 backdrop-blur-xl border border-white/20">
              <h3 className="text-lg font-semibold mb-4">Technical Skills</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  { title: "Programming", items: ["Python", "SQL", "JavaScript", "TypeScript", "Java"] },
                  { title: "LLM", items: ["GPT-4o", "Gemini", "Claude", "Prompt Engineering"] },
                  { title: "Frontend", items: ["React", "Next.js", "TailwindCSS", "TypeScript"] },
                  { title: "Backend", items: ["Node.js", "Django", "REST APIs"] },
                  { title: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
                  { title: "Tools", items: ["Git", "GitHub", "Power BI", "Tableau"] },
                ].map((group, i) => (
                  <div key={i}>
                    <p className="font-medium mb-2">{group.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((x) => (
                        <span key={x} className="px-2 py-1 rounded-lg bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/20 text-xs">{x}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROJECTS */}
          <section className="rounded-3xl p-8 shadow-xl bg-white/70 dark:bg-white/10 backdrop-blur-xl border border-white/20">
            <h3 className="text-lg font-semibold mb-6">Selected Projects</h3>
            <div className="space-y-6">
              {[
                {
                  title: "Malicious URL Detection using Machine Learning",
                  tech: "Python, Django, SVM, Random Forest, MySQL",
                  bullets: [
                    "Automated malicious URL testing pipeline.",
                    "Modeling with SVM & Random Forest.",
                    "Unit, integration and functional testing.",
                  ],
                },
                {
                  title: "Social Media MERN Clone",
                  tech: "React, Node.js, MongoDB",
                  bullets: [
                    "Full authentication with JWT.",
                    "Posting, comments, likes and profile mgmt.",
                    "Protected routes using middleware.",
                  ],
                },
                {
                  title: "SmartBuy E-Commerce + Voice Assistant",
                  tech: "React, DynamoDB, OpenAI",
                  bullets: [
                    "Multi-category e-commerce system.",
                    "DynamoDB real-time item updates.",
                    "AI chatbot integrated through OpenAI.",
                  ],
                },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="p-6 rounded-xl bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/20"
                >
                  <div className="flex justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{p.title}</h4>
                      <p className="text-sm opacity-70 mt-1">{p.tech}</p>
                    </div>
                  </div>
                  <ul className="list-disc ml-6 mt-3 space-y-1 opacity-90 text-sm">
                    {p.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </motion.div>
              ))}
            </div>
          </section>
        </motion.main>
      </div>
    </div>
  );
}
