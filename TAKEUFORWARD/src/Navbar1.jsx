import { useState, useEffect } from "react";

export default function Navbar1() {
  const [time, setTime] = useState({
    days: 7,
    hours: 24,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="w-full bg-[#e8673a] px-4 md:px-6 py-2 flex flex-col md:flex-row items-center justify-center md:justify-between gap-3 md:gap-0">
      {/* Left Text */}
      <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center md:text-left">
        <span className="text-white font-bold text-xs sm:text-sm">
          Use Code <span className="font-extrabold">"PAYDAY"</span>
        </span>
        <span className="text-white/80 text-xs sm:text-sm">
          Lifetime Access Won't Last Forever
        </span>
      </div>

      {/* Countdown Timer */}
      <div className="flex items-center gap-1 sm:gap-2 text-white font-bold">
        <div className="flex items-center gap-1">
          <span className="text-lg sm:text-2xl font-extrabold">{pad(time.days)}</span>
          <span className="text-[8px] sm:text-[10px] font-semibold tracking-widest uppercase text-white/80">
            Days
          </span>
        </div>
        <span className="text-lg sm:text-xl font-bold">:</span>
        <div className="flex items-center gap-1">
          <span className="text-lg sm:text-2xl font-extrabold">{pad(time.hours)}</span>
          <span className="text-[8px] sm:text-[10px] font-semibold tracking-widest uppercase text-white/80">
            Hours
          </span>
        </div>
        <span className="text-lg sm:text-xl font-bold">:</span>
        <div className="flex items-center gap-1">
          <span className="text-lg sm:text-2xl font-extrabold">{pad(time.minutes)}</span>
          <span className="text-[8px] sm:text-[10px] font-semibold tracking-widest uppercase text-white/80">
            Minutes
          </span>
        </div>
        <span className="text-lg sm:text-xl font-bold">:</span>
        <div className="flex items-center gap-1">
          <span className="text-lg sm:text-2xl font-extrabold">{pad(time.seconds)}</span>
          <span className="text-[8px] sm:text-[10px] font-semibold tracking-widest uppercase text-white/80">
            Seconds
          </span>
        </div>
      </div>

      {/* CTA Button */}
      <button className="bg-[#1a1a1a] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-1.5 sm:py-2 rounded-full hover:bg-black transition-all duration-200">
        Click Here
      </button>
    </div>
  );
}
