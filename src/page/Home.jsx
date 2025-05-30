import React from "react";
import background from "../assets/heroSection.png";
import appMockup from "../assets/heromobile.png";
import logoimage from "../assets/logoimage.png";
import play from '../assets/playstore.png'
import appdown from '../assets/appdown.png'
import Section1 from '../Component/Homecomponent/Section1'
import Section2 from '../Component/Homecomponent/Section2'
import Section3 from '../Component/Homecomponent/Section3'
import Section4 from "../Component/Homecomponent/Section4"
import Section5 from "../Component/Homecomponent/Section5"
import Footer from "../Component/Footer";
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
        className=" bg-cover bg-center flex flex-col md:flex-row items-center justify-between px-6  dm-sans pt-28 lg:px-20 text-white bg-[#05010d] "
        style={{
          backgroundImage: `url(${background})`,
          backgroundPosition: "top center"
        }}
      >
        <div className="md:w-1/2  w-full space-y-4  md:text-left">
          <div className="bg-[#49467c] text-white border-2 border-[#837da1] rounded-full px-4 py-2 inline-block text-sm font-medium">
            Future of Callertune App
          </div>
          <h1 className="text-4xl lg:text-[72px]   leading-tight">
            Tune in your World <br className="hidden md:block" /> With Trio <br className="hidden md:block"/> Callertune App
          </h1>
          <p className="text-lg text-gray-200">
           Effortlessly manage your callertunes with Trio, the ultimate app designed for<br/> seamless customization . Enjoy a variety of advanced features that enhance<br/> your experience.
          </p>
          <div className="flex justify-start items-start rounded-lg gap-8 pt-6">
            {/* Google Play */}
          
               <div>
                <img src={play} className=""/>
             </div>
               
             <div>
                <img src={appdown} className=""/>
             </div>
               
            
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <img src={appMockup} alt="App Preview" className="w-[280px] sm:w-[320px] lg:w-[550px] py-6 object-contain " />
        </div>

      </div>


      <div
        className="bg-[#000510] w-full flex justify-center items-center">
        <img src={logoimage} alt="App Preview" className="" />
      </div>
<Section1/>
<Section2/>
<Section3/>
<Section4/>
<Section5/>
<Footer/>
    </div>
  );
};

export default HeroSection;
