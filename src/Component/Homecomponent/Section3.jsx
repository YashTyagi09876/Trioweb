import React from 'react';
import icon from '../../assets/icon.png'
const features = [
  {
    title: 'Access to Advanced Tools',
    description:
      'Allow searching by song, artist or even lyrics/voice command. Offer filters for language, genre, mood or popularity to quickly find and preview tunes in the dark-themed, album-art interface.',
  },
  {
    title: 'Access to Advanced Tools',
    description:
      'Offer filters for language, genre, mood or popularity to quickly find and preview tunes in the dark-themed, album-art interface.',
  },
  {
    title: 'Access to Advanced Tools',
    description:
      'Offer filters for language, genre, mood or popularity to quickly find and preview tunes in the dark-themed, album-art interface.',
  },
  {
    title: 'Access to Advanced Tools',
    description:
      'Offer filters for language, genre, mood or popularity to quickly find and preview tunes in the dark-themed, album-art interface.',
  },
  {
    title: 'Access to Advanced Tools',
    description:
      'Offer filters for language, genre, mood or popularity to quickly find and preview tunes in the dark-themed, album-art interface.',
  },
  {
    title: 'Access to Advanced Tools',
    description:
      'Offer filters for language, genre, mood or popularity to quickly find and preview tunes in the dark-themed, album-art interface.',
  },
];

const AdvancedToolsSection = () => {
  return (
    <section className="bg-[#05010D] text-white  px-4  pb-10   ">
      <div className=" w-full px-6  lg:px-20 dm-sans">
        <div className='text-center dm-sans'>
        <p className="text-sm md:text-[19px] text-[#FFFFFF] mb-2">
            We deliver <span className="text-[#D29EF1]">best solution</span>
          </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 leading-snug ">
          One application with multiple options to give <br className="hidden md:block" />
          you freedom of buying & selling
        </h2>
</div>
        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white/5  border-[#FFFFFF33] border-2 backdrop-blur-sm rounded-xl p-6 hover:bg-[#2e213a] hover:border-hidden transition-all duration-300"
            >
              <div className="bg-[#42374d] p-3 rounded-full w-fit mb-4 inter">
               <img src={icon}/>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[17px]">{feature.title}</h3>
              <p className="text-sm text-[#919191] text-[15px]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvancedToolsSection;
