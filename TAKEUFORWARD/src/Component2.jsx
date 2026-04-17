import React, { useEffect, useRef, useState } from "react";
import dashboardImg from "./assets/Dashboard.png";

const Component2 = () => {
    const sectionRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  // Start count-up when section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
  
   return (
    <div
      ref={sectionRef}
      className="bg-black flex flex-col items-center justify-center py-10 md:py-16 px-4 gap-8 md:gap-12"
    >
     {/* Dashboard Image with orange border glow */}
<div className="relative w-full max-w-4xl">

  {/* Orange corner accents */}
  <div className="absolute -top-1 left-8 w-24 h-1 bg-[#d4622a] rounded-full" />
  <div className="absolute -top-1 right-8 w-24 h-1 bg-[#d4622a] rounded-full" />

  {/* Main image container */}
  <div className="rounded-xl overflow-hidden border border-[#2a2a2a] shadow-[0_0_60px_rgba(212,98,42,0.15)]">
    <img
      src={dashboardImg}
      alt="Dashboard"
      className="w-full h-auto object-cover"
    />
  </div>

</div>
      {/* ── Stats Row ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-24 w-full max-w-3xl text-center mt-6 md:mt-0">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} start={hasStarted} />
        ))}
      </div>
    </div>
  );
}

export default Component2



// ── Count-up Hook ──────────────────────────────────────────
const useCountUp = (target, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
};

// ── Stats Data ─────────────────────────────────────────────
const stats = [
  { value: 5644, suffix: "+", label: "Users Joined" },
  { value: 200,  suffix: "+", label: "Topics Covered" },
  { value: 1000, suffix: "+", label: "Questions" },
];

// ── Single Stat Card ───────────────────────────────────────
const StatCard = ({ value, suffix, label, start }) => {
  const count = useCountUp(value, 2000, start);
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-white font-bold text-4xl sm:text-5xl md:text-6xl">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="text-[#555] text-sm md:text-base">{label}</span>
    </div>
  );
};

