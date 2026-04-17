import React from "react";

const Component1 = () => {
  return (
    <div className="bg-[#000000] flex flex-col justify-center items-center h-screen px-4 py-2 gap-8">
      <h1 className="text-xs sm:text-sm bg-[#2f2f30] text-[#c9ccc9] text-center py-2 px-4 sm:px-5 border border-[#3a3a3a] rounded-full w-fit">
        Crafted by Top Engineers
      </h1>
      <div className="font-bold text-3xl sm:text-5xl md:text-7xl text-amber-50 text-center flex flex-col items-center justify-center gap-2 md:gap-4 w-full">
        <div className="">Upskill yourself With </div>
        <div className="font-bold text-3xl sm:text-5xl md:text-7xl text-amber-50 text-center flex items-center justify-center gap-2 md:gap-4 w-full">
          <div className="py-2 sm:py-3 md:py-4 px-3 sm:px-4 -skew-x-6 bg-[#e8712a] inline-block rounded-xl transform-[rotateY(20deg)]">
            Just One
          </div>
          <div className="">Subscription</div>
        </div>
        <p className="text-white font-bold text-base sm:text-lg text-center max-w-[90%] md:max-w-md leading-relaxed mt-2 md:mt-0">
        The most trusted platform for engineers to upskill and crack tech
        interviews in the least time
      </p>
     
      </div>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-base sm:text-2xl w-full sm:w-auto px-6 sm:px-0 mt-4 md:mt-0">
     <button className="bg-[#141427] text-white py-3 sm:py-2 px-6 rounded-md hover:bg-[#e8712a] transition-colors w-full sm:w-auto">
        Explore Offerings
      </button>
      <button className="bg-[#e8712a] border border-[#e8712a] text-white py-3 sm:py-2 px-6 rounded-md hover:bg-[#d13b16] hover:text-white transition-colors w-full sm:w-auto">Buy Now</button>
    
      </div>
      </div>
  );
};

export default Component1;
