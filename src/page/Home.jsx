import React from "react";
import background from "../assets/heroSection.png";
import appMockup from "../assets/heromobile.png";
import logoimage from "../assets/logos.png";
// import Marquee from "react-fast-marquee";
// import logo1 from "../assets/logo1.png";
// import logo2 from "../assets/logo2.png";
// import logo3 from "../assets/logo3.png";
// import logo4 from "../assets/logo4.png";
// import logo5 from "../assets/logo5.png";
const HeroSection = () => {
  return (
    <div className="  pb-10 h-screen ">
    <div
      className=" bg-cover bg-center flex flex-col md:flex-row items-center justify-between px-6 pt-28 lg:px-20 text-white bg-[#05010d] "
     style={{
    backgroundImage: `url(${background})`,
    backgroundPosition:"top center"
  }}
     >
      <div className="max-w-xl space-y-6 text-center md:text-left">
        <div className="bg-white text-black rounded-full px-4 py-1 inline-block text-sm font-medium">
          Future of Callertune App
        </div>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Tune in your World <br /> With Trio Callertune App
        </h1>
        <p className="text-lg text-gray-200">
          Effortlessly manage your callertunes with Trio. Enjoy a variety of advanced features that enhance your experience.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-4">
          <img src="/google-play.png" alt="Google Play" className="h-12" />
          <img src="/app-store.png" alt="App Store" className="h-12" />
        </div>
      </div>

      <div className="mt-10 md:mt-0">
        <img src={appMockup} alt="App Preview" className="w-[280px] sm:w-[320px] lg:w-[550px] py-6 object-contain " />
      </div>
  
    </div>
 

 <div
className="bg-[#000510]"


>
     <img src={logoimage} alt="App Preview" className="" /> 
</div>
 
 </div>
  );
};

export default HeroSection;
