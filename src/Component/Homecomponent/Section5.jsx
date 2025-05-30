import React from "react";
 
const DownloadSection = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-[200px] bg-[#05010d] text-white pb-8 inter">
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-2">
        Ready for take-off?
      </h2>
      <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4">
        Download the Trio app and start Vibing on music with our app
      </p>
      <button className="px-4 py-2  text-white text-xs sm:text-sm md:text-base rounded-full bg-gradient-to-b from-[#1b1722] to-[#06020e]  shadow-md hover:bg-gray-200 transition">
        Download App
      </button>
    </section>
  );
};
 
export default DownloadSection;