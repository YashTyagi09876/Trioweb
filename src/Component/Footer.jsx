import React from "react";
import google from '../assets/playstore.png';
import appstore from '../assets/appdown.png';
import facebook from "../assets/Facebook.png";
import twitter from "../assets/twitter.png";
import instagram from "../assets/instagram.png";
 
export default function Footer() {
    return (
        <footer className="bg-[#05010d] text-white py-12 px-4 sm:px-6 md:px-12 lg:px-20">
            <div className=" ">
                <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16 xl:gap-20">
 
                    {/* Brand Section */}
                    <div className="w-full md::w-[30%] flex flex-col items-center lg:items-start text-center lg:text-left">
                        <h2 className="text-[32px] font-bold text-[#D29EF1] mb-4">Trio</h2>
                        <p className="text-sm mt-2 leading-relaxed text-[#FFFFFFCC] text-[17px] md:w-[60%] w-full">
                            Effortlessly manage your callertunes with Trio, the ultimate app designed for seamless customization. Enjoy a variety of advanced features that enhance your experience.
                        </p>
                        <div className="flex items-center gap-4 mt-6">
                            {[
                                  { icon: instagram, alt: "Instagram", label: "Visit our Instagram" },
                                { icon: facebook, alt: "Facebook", label: "Visit our Facebook" },
                              { icon: twitter, alt: "Twitter", label: "Visit our Twitter" }
                            ].map((social) => (
                                <a
                                    key={social.alt}
                                    href="#"
                                    aria-label={social.label}
                                    className="flex items-center justify-center w-9 h-9 bg-[#1e1a25] rounded-full hover:bg-purple-500 transition-colors"
                                >
                                    <img src={social.icon} alt={social.alt} className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>
 
                    {/* Links Section */}
                    <div className="w-full md:w-[70%]  grid  grid-cols-2 md:grid-cols-3  gap-10  ">
 
                        <nav aria-label="Quick links">
                            <h3 className="font-semibold  mb-4 text-[#FFFFFF]">Links</h3>
                            <ul className="text-sm space-y-3 text-gray-300">
                                {['Features', 'Benefits', 'Services', 'Why Trio', 'FAQs'].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="hover:text-white transition-colors">{item}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
 
                        <nav aria-label="Additional pages">
                            <h3 className="font-semibold text-white mb-4 text-lg">Other Pages</h3>
                            <ul className="text-sm space-y-3 text-gray-300">
                                {['Error 404', 'Terms & Conditions', 'Privacy Policy'].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="hover:text-white transition-colors">{item}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
 
                        <div className="flex flex-col items-center ">
                            <h3 className="font-semibold text-white mb-4 text-lg">Download App</h3>
                            <div className="space-y-2 w-full flex flex-col gap-4">
                                <a href="#" aria-label="Download on Google Play">
                                    <img src={google} alt="Google Play" className=" " />
                                </a>
                                <a href="#" aria-label="Download on App Store">
                                    <img src={appstore} alt="App Store" className="w-[171px]  h-[70px]" />
                                </a>
                            </div>
                        </div>
 
                    </div>
                </div>
 
                {/* Copyright */}
                <div className="mt-12 pt-6 border-t border-gray-800 text-center text-sm text-gray-400">
                    © {new Date().getFullYear()} Trio. All rights reserved.
                </div>
            </div>
        </footer>
    );
}