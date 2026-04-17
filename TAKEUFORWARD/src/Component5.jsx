import pic1 from "./assets/99ba8fdddf81bb7aea1a31dc7d7278f1.png";
import pic2 from "./assets/93914de79b3a8d1be89b76a228ec02db.png";
import pic3 from "./assets/a1978fe8be917ee22a091196f3afeaf7.png";
import pic4 from "./assets/bef4dbb2ef3c96154071b11e588d1266.png";
import pic5 from "./assets/c0daa0c0d36be258af6a2d8854c8cae4.png";
import pic6 from "./assets/f2189c7e2ce21c4ea8e281f18cc2228a.png";

const testimonials = [
  {
    id: 1,
    text: `"I am genuinely impressed by how every little detail is so well thought out.\n\nIt's so evident that when someone is truly passionate about what they're building, it reflects in the product and that's exactly the case with TUF. 🤝"`,
    name: "Kashish",
    handle: "@whatkashish",
    avatar: pic1,
  },
  {
    id: 2,
    text: `"Just had a demo of @takeUforward_V3 — super impressive!\n• Feature-rich & intuitive\n• Learner-first approach\n• Smart personalization\n• Real problem-solving focus\n\nA big shoutout to the amazing team — you're building something truly impactful. Best of luck"`,
    name: "Suraj Jha",
    handle: "@sigmadev234",
    avatar: pic2,
  },
  {
    id: 3,
    text: `"Such a crazy 1 stop platform for Interview Preparation. The content quality and structure is amazing!\n\nThe personalized roadmap and lifetime access make it even better.\n\nHighly Recommending TUF+ V3 for anyone serious about their tech career 🔥"`,
    name: "Aarchi Gandhi",
    handle: "@FafdaJalebie",
    avatar: pic3,
  },
  {
    id: 4,
    text: `"What a great demo! Nicely done @striver_79 and team!! 👌\n\nSo excited to think about all the devs who would be using this product to prepare themselves for the challenges and skills ahead!\n\nIt has a single-pay lifetime access license!! So cool! ❤️\n\n(P.S – Goodbye Leetcode)"`,
    name: "Devraj Chatterjee",
    handle: "@devrajc",
    avatar: pic4,
  },
  {
    id: 5,
    text: `"TUF+ V3 is a one-of-a-kind platform that's revolutionizing interview prep.\n\nReally amazing what @striver_79 and team have pulled in such a small amount of time. The attention to detail and comprehensive coverage of topics is outstanding.\n\nDefinitely the best platform I've seen for technical interview preparation!"`,
    name: "Priya Mehta",
    handle: "@priyamehta_dev",
    avatar: pic5,
  },
  {
    id: 6,
    text: `"V3 looks very promising 🚀\n\nAll the very best @striver_79 and entire @takeUforward_team."`,
    name: "Rahul Sharma",
    handle: "@rahulsharma_cs",
    avatar: pic6,
  },
];

const XIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="#555"
    className="shrink-0"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TestimonialCard = ({ testimonial }) => {
  const { text, name, handle, avatar } = testimonial;

  return (
    <div className="bg-[#000000] border border-[#333] rounded-xl p-5 flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(232,103,58,0.25)] hover:border-[#e8673a]">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[13px] font-bold text-[#e8673a] tracking-wide">
          TUF+ V3
        </span>
        <XIcon />
      </div>

      <p className="text-[13px] text-[#c8c5bd] leading-relaxed flex-1 mb-4 whitespace-pre-line">
        {text}
      </p>

      <div className="border-t border-[#000000] mb-3" />

      <div className="flex items-center gap-2.5">
        <img
          src={avatar}
          alt={name}
          className="w-9 h-9 rounded-full object-cover shrink-0 border border-[#3a3a3a]"
        />
        <div>
          <p className="text-[13px] font-semibold text-[#e8e5de] m-0">{name}</p>
          <p className="text-xs text-[#666] mt-0.5 m-0">{handle}</p>
        </div>
      </div>
    </div>
  );
};

export default function Component5() {
  return (
    <section className="bg-[#1c1c1c] py-10 md:py-16 px-4 md:px-6 min-h-screen font-sans w-full overflow-hidden">
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-[#f0ede6] mb-2 tracking-tight">
          What People Are <span className="text-[#e8673a] block sm:inline mt-1 sm:mt-0">Saying</span>
        </h2>
        <p className="text-sm md:text-base text-[#888] px-2">
          Real testimonials from our community of successful engineers
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-5xl mx-auto px-2 sm:px-0">
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
      </div>
    </section>
  );
}