import React from 'react';
import sim from "../../assets/mobilesim.png"
import icon1 from '../../assets/icon1.png'
import icon2 from '../../assets/icon2.png'
import icon3 from '../../assets/icon3.png'
const OperatorSection = () => {
  return (
    <section className="bg-[#05010d] text-white py-4 px-6 md:px-16 dm-sans ">
      <div className=" flex flex-col md:flex-row gap-12 items-center">

        {/* Left: Operators */}
      <div className='md:w-1/2 w-full'>
        <img src={sim}/>
      </div>

        {/* Right: Text and Features */}
        <div className="w-full md:w-1/2">
          <p className="text-sm md:text-[19px] text-[#FFFFFF] mb-2">
            We deliver <span className="text-[#D29EF1]">best solution</span>
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-[43px] font-bold mb-4 leading-snug">
            We support Wide range of <br className=' hidden md:block' /> operators
          </h2>
          <p className="text-[#FFFFFF99] text-[17.46px] mb-6">
            Trio offers extensive support for various mobile operators, ensuring a seamless experience for users across different networks.
          </p>

          {/* Feature List */}
          <ul className="space-y-4">
            <li className="flex items-center gap-4">
              <div className="bg-[#1e1a25] p-3 rounded-full">
               <img src={icon1}/>
              </div>
               <span className=' md:text-[21px] text-[16px]'>Callertune Operator Compatibility</span>
            </li>
            <li className="flex items-center gap-4">
              <div className="bg-[#1e1a25] p-3 rounded-full">
                <img src={icon2}/>
              </div>
               <span className=' md:text-[21px] text-[16px]'>Switch Easily</span>
            </li>
            <li className="flex items-center gap-4">
             <div className="bg-[#1e1a25] p-3 rounded-full">
                <img src={icon3}/>
              </div>
              <span className=' md:text-[21px] text-[16px]'>User-Friendly Mobile Applications</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default OperatorSection;
