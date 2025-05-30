import React from "react";
import mobile from '../../assets/mobile.png'
import play from '../../assets/playstore.png'
import appdown from '../../assets/appdown.png'
const AppDownloadSection = () => {
    return (
        <div className="bg-[#05010d] text-white px-6 py-12 md:py-24">
            <div className="  flex flex-col md:flex-row items-center justify-between gap-10  px-4  lg:px-20">
                {/* Left Section */}
                <div className="md:w-1/2 w-full">
                    <p className="text-sm text-gray-400 mb-2">
                        We deliver  <span className="text-[#D29EF1]">best solution</span>
                    </p>
                    <h2 className="text-3xl md:text-4xl lg:text-[43px] font-bold text-[#FFFFFF] mb-4">
                        Download from App Store <br className="hidden md:block" />
                        and Playstore
                    </h2>
                    <p className="text-[#FFFFFF99] mb-2 text-[17px]">
                        Trio offers extensive support for various mobile operators, ensuring a seamless
                        experience for users across different networks.
                    </p>
                    <p className="text-[#FFFFFF99] mb-2 text-[17px]">
                        Trio offers extensive support for various mobile operators, ensuring a seamless
                        experience for users across different networks.
                    </p>

                    <div className="flex justify-start gap-6 pt-6 rounded-lg">
                        {/* Google Play */}

                        <div>
                            <img src={play} className="" />
                        </div>

                        <div>
                            <img src={appdown} className="" />
                        </div>


                    </div>
                </div>

                {/* Right Section */}
                <div className="md:w-1/2 w-full flex justify-center">
                    <img
                        src={mobile}
                        alt="Mobile UI"
                        className="w-[280px] md:w-[550px] rounded-2xl shadow-2xl"
                    />
                </div>
            </div>
        </div>
    );
};

export default AppDownloadSection;
