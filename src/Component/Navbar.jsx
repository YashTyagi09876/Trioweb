import React, { useState } from "react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="absolute top-0 left-0 w-full z-50 text-white dm-sans">
            <div className=" mx-auto  px-6   lg:px-20  py-4 flex justify-between items-center">
                {/* Logo */}
                <div className=" lg:text-[30px]  md:text-2xl text-xl font-bold">Trio</div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-8 text-sm font-medium border-2 border-[#FFFFFF1C]    bg-gradient-to-r from-[#FFFFFF1C] to-[#453d6b]    rounded-full py-4 px-6" >
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Features</a></li>
                    <li><a href="#">Product</a></li>
                    <li><a href="#">Contact us</a></li>
                    <li><a href="#">Testimonial</a></li>
                </ul>

                {/* Desktop CTA Button */}
                <button
                    className="hidden md:block text-white px-4 py-2 rounded-full text-[14px] transition border-2 border-[#FFFFFF1C] bg-gradient-to-t from-[#FFFFFF1C] to-[#000000] inter
"
                   
                >
                    Download App
                </button>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden text-2xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? "✕" : "☰"}
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div className="md:hidden bg-black bg-opacity-90 px-6 py-4 space-y-4 text-center text-sm">
                    <a href="#" className="block">Home</a>
                    <a href="#" className="block">Features</a>
                    <a href="#" className="block">Product</a>
                    <a href="#" className="block">Contact us</a>
                    <a href="#" className="block">Testimonial</a>
                    <button className="w-full bg-white text-black py-2 rounded-full mt-2">
                        Download App
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
