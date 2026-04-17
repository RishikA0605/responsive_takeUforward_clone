import React from "react";

const features = [
  {
    name: "DSA (Basics to Advanced)",
    tuf:   { yes: true,  label: "Yes", badge: true,  desc: "Curated list for beginners with practice set" },
    alpha: { yes: true,  label: "Yes", badge: false, desc: "Basic coverage" },
  },
  {
    name: "Live Content",
    tuf:   { yes: false, label: "No",  badge: false, desc: "Too crowded and chaotic" },
    alpha: { yes: true,  label: "Yes", badge: false, desc: "Available" },
  },
  {
    name: "Recorded Content",
    tuf:   { yes: true,  label: "Yes", badge: true,  desc: "Broken down to smaller parts to save time" },
    alpha: { yes: true,  label: "Yes", badge: false, desc: "Available" },
  },
  {
    name: "DSA (Pattern Wise)",
    tuf:   { yes: true,  label: "Yes", badge: true,  desc: "Comprehensive patterns" },
    alpha: { yes: false, label: "No",  badge: false, desc: "Limited" },
  },
  {
    name: "1000+ Practice Problems",
    tuf:   { yes: true,  label: "Yes", badge: true,  desc: "Extensive problem bank" },
    alpha: { yes: false, label: "No",  badge: false, desc: "Apart from very few" },
  },
  {
    name: "Customised Roadmap",
    tuf:   { yes: true,  label: "Yes", badge: true,  desc: "Personalized learning path" },
    alpha: { yes: false, label: "No",  badge: false, desc: "Generic approach" },
  },
  {
    name: "Course + Platform",
    tuf:   { yes: true,  label: "Yes", badge: true,  desc: "Integrated experience" },
    alpha: { yes: false, label: "No",  badge: false, desc: "Apart from few dead ones" },
  },
  {
    name: "Notes Downloader to Google Docs",
    tuf:   { yes: true,  label: "Yes", badge: true,  desc: "Seamless integration" },
    alpha: { yes: false, label: "No",  badge: false, desc: "Not available" },
  },
];

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-0.5">
    <circle cx="10" cy="10" r="10" fill="#e8673a" />
    <path d="M5.5 10.5l3 3 6-6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-0.5">
    <circle cx="10" cy="10" r="9" fill="none" stroke="#4b5563" strokeWidth="1.5" />
    <path d="M6.5 6.5l7 7M13.5 6.5l-7 7" stroke="#4b5563" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export default function Component6() {
  return (
    <section className="bg-[#000000] min-h-screen py-10 md:py-14 px-4 font-sans w-full overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">
          <span className="text-white">Compare </span>
          <span className="text-[#e8673a]">What You Learn</span>
        </h2>
        <p className="text-xs md:text-sm text-gray-500">
          See how TUF stands out from other platforms
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-2xl mx-auto overflow-x-auto pb-4">
        <div
          className="rounded-xl border border-[#2a2a2a] overflow-hidden min-w-[500px]"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 2fr 1.5fr",
            gridTemplateRows: `52px repeat(${features.length}, auto)`,
          }}
        >

        {/* Header Row */}
        <div
          className="flex items-center px-4 bg-[#1c1c1c] border-r border-b border-[#2a2a2a]"
          style={{ gridColumn: 1, gridRow: 1 }}
        >
          <span className="text-xs font-semibold text-gray-300">Features</span>
        </div>

        <div
          className="flex items-center justify-center gap-1.5 px-4 bg-[#1c1c1c] border-r border-b border-[#2a2a2a]"
          style={{ gridColumn: 2, gridRow: 1 }}
        >
          <span className="text-xs font-semibold text-[#e8673a]">TUF</span>
        </div>

        <div
          className="flex items-center justify-center px-4 bg-[#1c1c1c] border-b border-[#2a2a2a]"
          style={{ gridColumn: 3, gridRow: 1 }}
        >
          <span className="text-xs font-semibold text-gray-300">
            Alpha Platforms
          </span>
        </div>

        {/* Rows */}
        {features.map((row, i) => {
          const gridRow = i + 2;
          const isLast = i === features.length - 1;

          const isEven = i % 2 === 0;
          const rowBg = isEven ? "bg-[#000000]" : "bg-[#1c1c1c]";

          return (
            <React.Fragment key={i}>
              {/* Col 1 */}
              <div
                className={`flex items-center px-4 py-3 ${rowBg} border-r border-[#222] ${!isLast ? "border-b" : ""}`}
                style={{ gridColumn: 1, gridRow }}
              >
                <span className="text-xs text-gray-300 font-medium">
                  {row.name}
                </span>
              </div>

              {/* Col 2 */}
              <div
                className={`flex items-start gap-2 px-4 py-3 ${rowBg} border-r border-[#222] ${!isLast ? "border-b" : ""}`}
                style={{ gridColumn: 2, gridRow }}
              >
                {row.tuf.yes ? <CheckIcon /> : <CrossIcon />}
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-white">
                      {row.tuf.label}
                    </span>
                    {row.tuf.badge && (
                      <span className="text-[10px] font-semibold text-white bg-[#e8673a] px-1.5 py-px rounded-sm">
                        Advantage
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-gray-500">
                    {row.tuf.desc}
                  </span>
                </div>
              </div>

              {/* Col 3 */}
              <div
                className={`flex items-start gap-2 px-4 py-3 ${rowBg} ${!isLast ? "border-b border-[#222]" : ""}`}
                style={{ gridColumn: 3, gridRow }}
              >
                {row.alpha.yes ? <CheckIcon /> : <CrossIcon />}
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-white">
                    {row.alpha.label}
                  </span>
                  <span className="text-[11px] text-gray-500">
                    {row.alpha.desc}
                  </span>
                </div>
              </div>
            </React.Fragment>
          );
        })}
        </div>
      </div>
    </section>
  );
}