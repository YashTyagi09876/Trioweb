import React from 'react'; 
import image from '../../assets/typeimage.png'
import background from '../../assets/BG.png'
const AdvancedToolsSection = () => {
    return (
        <div 
        className=" bg-cover bg-center  items-center justify-between px-6 pt-20 lg:px-20 text-white bg-[#05010d] dm-sans "
               style={{
                 backgroundImage: `url(${background})`,
                 backgroundPosition: "top center"
               }}
       >

            <div className=" w-full px-6  lg:px-20 text-center">
             
                    <p className="text-sm md:text-[19px] text-[#FFFFFF] mb-2">
                        We deliver <span className="text-[#D29EF1]">best solution</span>
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 leading-snug ">
                        App With trending Callertunes to make your <br className="hidden md:block" />
                  callers tune in.
                    </h2>
                </div>
      
        <div className='flex justify-center items-center'>
                <img src={image} className=' '/>
              </div>
        </div>
    );
};

export default AdvancedToolsSection;
