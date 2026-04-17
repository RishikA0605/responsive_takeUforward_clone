export default function Component4() {
  return (
    // STEP 1 — Page wrapper
    <div className="bg-black  min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-10 md:py-16">
      {/* STEP 2 — Heading + subtitle */}
      <div className="text-center mb-8 md:mb-12">
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          Choose Your <span className="text-[#e8712a]">Plan</span>
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm mt-2 px-2">
          Select the perfect plan for your coding journey
        </p>
      </div>

      {/* STEP 3 — Cards row */}
      <div className="flex flex-col xl:flex-row items-center justify-center gap-6 xl:gap-1 mt-8 xl:mt-0">
        {/* ── CARD 1: Sprint Plan (left, white) ── */}
        <div className="bg-white rounded-2xl p-6 w-full max-w-[340px] xl:w-90 flex flex-col gap-4">
          {/* STEP 4 — Title + subtitle */}
          <h2 className="text-2xl font-bold text-gray-900">Sprint Plan</h2>
          <p className="text-sm text-gray-500 -mt-2">
            Perfect for beginners starting their coding journey
          </p>

          {/* STEP 5 — Price box */}
          <div className="bg-gray-100 rounded-xl px-4 py-3 relative">
            {/* Discount badge */}
            <span className="absolute -top-3 right-3 bg-[#e8712a] text-white text-xs font-bold px-3 py-1 rounded-full">
              27% OFF
            </span>

            {/* Strikethrough prices */}
            <div className="flex gap-3 text-xs text-gray-400 mb-1 font-bold">
              <span>
                ORIGINAL <span className="line-through">₹8999</span>
              </span>
              <span>
                REGULAR <span className="font-extrabold">₹6599</span>
              </span>
            </div>

            {/* Main price */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Now</span>
              <span className="text-4xl font-bold text-[#e8712a]">₹4,289</span>
            </div>

            {/* STEP 6 — Coupon + Validity */}
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-500">Coupon:</span>
              <span className="bg-[#e8712a] text-white font-bold px-3 py-1 rounded-md text-xs">
                PAYDAY
              </span>
              <span className="text-gray-500">
                Validity: <strong className="text-gray-800">12 Months</strong>
              </span>
            </div>
          </div>
          {/* STEP 7 — Divider */}
          <hr className="border-gray-200" />

          {/* STEP 8 — What's included heading */}
          <p className="text-sm font-semibold text-gray-700">
            What's included:
          </p>

          {/* STEP 9 — Green tick items */}
          <div className="flex flex-col gap-3">
            {["All features", "Only DSA, Core & Aptitude"].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-sm text-gray-700"
              >
                <span className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0 text-white text-xs font-bold">
                  ✓
                </span>
                {item}
              </div>
            ))}

            {/* STEP 10 — Red cross items */}
            {["AI Doubt Support", "Biweekly Sessions", "Code Review"].map(
              (item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm text-gray-400"
                >
                  <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center shrink-0 text-white text-xs font-bold">
                    ✗
                  </span>
                  {item}
                </div>
              ),
            )}
          </div>

          {/* STEP 11 — Buy button */}
          <button className="mt-auto bg-[#1a1a2e] text-white text-sm font-semibold py-3 rounded-xl w-full cursor-pointer">
            Buy Now @ ₹4289.35
          </button>
        </div>
        {/* ── END CARD 1 ── */}

        {/* ── CARD 2: Pinnacle Plan (middle, orange, taller) ── */}
        <div
          className="bg-[#ea753f] rounded-2xl p-6 w-full max-w-[340px] xl:w-90 flex flex-col gap-4 relative z-10 shadow-2xl xl:-mt-10 xl:-mb-10"
        >
          {/* Most Popular badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-[#a74b15] text-xs font-semibold px-4 py-1 rounded-full shadow">
            Most Popular
          </div>

          {/* STEP 4 — Title + subtitle */}
          <h2 className="text-2xl font-bold text-white mt-2">Pinnacle Plan</h2>
          <p className="text-sm text-orange-100 -mt-2">
            Go all in — with expert support & lifetime access
          </p>

          {/* STEP 5 — Price box */}
          <div className="bg-[#f3d1bd] rounded-xl px-4 py-3 relative text-[#a74b15] font-bold">
            {/* Discount badge */}
            <span className="absolute -top-3 right-3 bg-white text-[#e8712a] text-xs font-bold px-3 py-1 rounded-full">
              24% OFF
            </span>

            {/* Strikethrough prices */}
            <div className="flex gap-3 text-xs  mb-1 font-bold">
              <span>
                ORIGINAL <span className="line-through">₹11995</span>
              </span>
              <span>
                REGULAR <span className="font-extrabold">₹9120</span>
              </span>
            </div>

            {/* Main price */}
            <div className="flex items-center gap-2">
              <span className="text-sm ">Now</span>
              <span className="text-4xl font-bold text-[#e8712a]">₹5,928</span>
            </div>

            {/* STEP 6 — Coupon + Validity */}
            <div className="flex items-center gap-2 text-sm bg-transparent rounded-xl px-3 py-2 text-[#a74b15]">
              <span className="">Coupon:</span>
              <span className="bg-[#e8712a] border border-white text-white font-bold px-3 py-1 rounded-md text-xs">
                PAYDAY
              </span>
              <span className="">
                Validity: <strong className="text-[#a74b15]">Lifetime</strong>
              </span>
            </div>
          </div>

          {/* STEP 7 — Divider */}
          <hr className="border-orange-400" />

          {/* STEP 8 — What's included heading */}
          <p className="text-sm font-semibold text-white">What's included:</p>

          {/* STEP 9 — All green ticks (no red cross) */}
          <div className="flex flex-col gap-3">
            {[
              "All features",
              "DSA, Core, Design & Aptitude",
              "AI Doubt Support",
              "Biweekly Sessions",
              "Code Review",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-sm text-white"
              >
                <span className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0 text-white text-xs font-bold">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>

          {/* STEP 11 — Buy button */}
          <button className="mt-auto bg-white text-[#e8712a] text-sm font-semibold py-3 rounded-xl w-full cursor-pointer">
            Buy Now @ ₹5928
          </button>
        </div>
        {/* ── END CARD 2 ── */}

        {/* ── CARD 3: Enterprise Plan (right, white, no price box) ── */}
        <div className="bg-white rounded-2xl p-6 w-full max-w-[340px] xl:w-90 flex flex-col gap-4">
          {/* STEP 4 — Title + subtitle */}
          <h2 className="text-2xl font-bold text-gray-900">Enterprise Plan</h2>
          <p className="text-sm text-gray-500 -mt-2">
            Perfect for a group of people (minimum 30) who are looking for an
            extra discount
          </p>

          {/* STEP 7 — Divider (no price box here) */}
          <hr className="border-gray-200" />

          {/* STEP 8 — What's included heading */}
          <p className="text-sm font-semibold text-gray-700">
            What's included:
          </p>

          {/* STEP 9 — All green ticks */}
          <div className="flex flex-col gap-3">
            {[
              "All features of Pinnacle",
              "Performance Dashboard",
              "Centralized Billing & Licensing",
              "Custom Curriculum",
              "Exclusive Webinars & Industry Events",
              "Batch Enrollment & Role Access",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-sm text-gray-700"
              >
                <span className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0 text-white text-xs font-bold">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>

          {/* STEP 11 — Contact button */}
          <button className="mt-auto bg-[#1a1a2e] text-white text-sm font-semibold py-3 rounded-xl w-full cursor-pointer">
            Contact Us
          </button>
          <div className="bg-white rounded-xl h-12.5 "></div>
        </div>
        {/* ── END CARD 3 ── */}
      </div>
      {/* ── END cards row ── */}
    </div>
  );
}
