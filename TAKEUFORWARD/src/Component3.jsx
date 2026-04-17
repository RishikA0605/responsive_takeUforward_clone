import { useState } from "react";

import dsaImg from "./assets/dsa.png";
import problemsImg from "./assets/problems.png";
import lifetimeImg from "./assets/lifetimes.png";
import roadmapImg from "./assets/roadmap.png";
import coreImg from "./assets/core.png";
import oopsImg from "./assets/oops.png";

const tabs = [
  {
    label: "DSA (Basics to Advanced)",
    title: "DSA (Basics to Advanced)",
    desc: "Comprehensive DSA course covering from basic to advanced concepts",
    bullets: [
      "150+ structured video lectures",
      "Hand-picked coding questions",
      "Downloadable notes & cheat-sheets",
    ],
    btn: "Explore Syllabus",
    image: dsaImg,
  },
  {
    label: "Pool of 1000+ Problems",
    title: "Pool of 1000+ Problems",
    desc: "Curated problem set covering every major topic tested in top product companies",
    bullets: [
      "1000+ hand-selected questions",
      "Company-wise filter (FAANG, startups)",
      "Difficulty tags: Easy / Medium / Hard",
    ],
    btn: "Browse Problems",
    image: problemsImg,
  },
  {
    label: "Lifetime Validity",
    title: "Lifetime Validity",
    desc: "Pay once and get access to all current and future content forever — no renewals",
    bullets: [
      "One-time purchase, lifetime access",
      "All future updates included free",
      "Access on mobile & desktop anytime",
    ],
    btn: "Get Lifetime Access",
    image: lifetimeImg,
  },
  {
    label: "Personalised Roadmap",
    title: "Personalised Roadmap",
    desc: "AI-powered roadmap that adapts to your current skill level and target company",
    bullets: [
      "Skill assessment quiz on signup",
      "Company-specific preparation plan",
      "Daily study schedule generation",
    ],
    btn: "Start Assessment",
    image: roadmapImg,
  },
  {
    label: "Core Subjects",
    title: "Core Subjects",
    desc: "Deep-dive into OS, DBMS, Computer Networks, and System Design",
    bullets: [
      "Operating Systems from scratch",
      "DBMS with SQL practise",
      "Computer Networks essentials",
    ],
    btn: "Explore Subjects",
    image: coreImg,
  },
  {
    label: "OOPs Module",
    title: "OOPs Module",
    desc: "Master Object-Oriented Programming through real-world examples and design patterns",
    bullets: [
      "4 pillars: encapsulation, inheritance, polymorphism, abstraction",
      "Design patterns (Singleton, Factory, Observer)",
      "OOP-based interview questions",
    ],
    btn: "Start OOPs",
    image: oopsImg,
  },
];

export default function Component3() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    
    <div className="bg-[#1d1c20] ">
        <div className="flex flex-col items-center justify-center py-10 md:py-16 px-4 gap-8 md:gap-10">
      {/* Heading */}
      <h1 className="text-center text-3xl md:text-5xl font-bold mb-4 md:mb-8 text-[rgb(252,249,249)]">
        Everything You Need to{" "}
        <span className="text-[#e8712a] text-3xl md:text-5xl block sm:inline mt-2 sm:mt-0">Crack Interviews</span>
      </h1>

      {/* Tab buttons */}
      
     <div className="bg-[#2a1a10] rounded-2xl px-3 py-2 flex flex-wrap justify-center gap-2 items-center mb-5 w-full md:w-fit mx-auto">
  {tabs.map((t, i) => (
    <button
      key={i}
      onClick={() => setActive(i)}
      className={`px-4 py-2 rounded-2xl text-sm font-medium cursor-pointer transition-all duration-150
        ${active === i
          ? "bg-[#e8712a] text-white"
          : "bg-transparent text-[#dd9b75] hover:text-white hover:bg-[#4e382b]"
        }`}
    >
      {t.label}
    </button>
  ))}
</div>
      

      {/* Panel */}
      <div className="flex flex-col md:flex-row gap-8 items-center bg-[#000000] rounded-xl p-4 sm:p-6 md:p-8 w-full max-w-5xl">

        {/* LEFT — text */}
        <div className="flex-1 w-full md:w-1/2">

          <h2 className="text-xl md:text-2xl font-semibold text-[#e8712a] mb-2 text-center md:text-left">
            {tab.title}
          </h2>

          <p className="text-sm text-gray-400 leading-relaxed mb-4 text-center md:text-left">
            {tab.desc}
          </p>

          {/* Bullets with small circle */}
          <div className="flex flex-col gap-3 mb-6">
            {tab.bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-3">
                {/* Small orange circle */}
                <span className="w-2 h-2 rounded-full bg-[#e8712a] shrink-0 mt-1.5"></span>
                <span className="text-sm text-gray-300">{b}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-center md:justify-start">
            <button className="px-5 py-2.5 bg-[#e8712a] text-white text-sm font-semibold rounded-lg cursor-pointer">
              {tab.btn} ›
            </button>
          </div>

        </div>

        {/* RIGHT — image */}
        <div className="flex-1 w-full md:w-1/2 flex justify-center items-center">
          <img
            src={tab.image}
            alt={tab.title}
            className="w-full h-auto max-w-[280px] sm:max-w-sm md:max-w-lg rounded-xl object-cover"
          />
        </div>

      </div>
      </div>
    </div>
  );
}