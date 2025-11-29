import { useState } from 'react';

export default function ImageMarquee() {
  const [stopScroll, setStopScroll] = useState(false);

  const cardData = [
    { title: "Bridal Mehndi Designs", image: "/images/me1.jpeg" },
    { title: "Festival Henna Art", image: "/images/me2.jpeg" },
    { title: "Custom Mehndi Creations", image: "/images/me3.jpeg" },
    { title: "Party Henna Styles", image: "/images/me6.jpeg" },
  ];

  return (
    <section className="w-full py-16 bg-[#FDF1ED]">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Featured <span className="text-amber-600">Mehndi Creations</span>
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Discover our latest bridal, festival, and custom henna designs.
        </p>

        <div 
          className="overflow-hidden relative max-w-6xl mx-auto rounded-3xl mt-12"
          onMouseEnter={() => setStopScroll(true)}
          onMouseLeave={() => setStopScroll(false)}
        >
          <div className="absolute left-0 top-0 h-full w-12 lg:w-32 z-20 pointer-events-none bg-gradient-to-r from-[#FDF1ED] to-transparent" />
          <div className="absolute right-0 top-0 h-full w-12 lg:w-32 z-20 pointer-events-none bg-gradient-to-l from-[#FDF1ED] to-transparent" />

          <div 
            className="flex w-fit py-6"
            style={{ 
              animation: `marqueeScroll ${cardData.length * 3}s linear infinite`,
              animationPlayState: stopScroll ? "paused" : "running"
            }}
          >
            <div className="flex space-x-8">
              {[...cardData, ...cardData].map((card, index) => (
                <div key={index} className="w-72 flex-shrink-0 relative group">
                  <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden group-hover:scale-95 group-hover:-translate-y-2">
                    <div className="h-80 overflow-hidden relative">
                      <img 
                        src={card.image} 
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        onError={(e)=>e.target.src="https://via.placeholder.com/288x320/FFE4D6/666666?text=Mehndi+Image"}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-2 mt-8">
          {cardData.map((_, index) => (
            <div key={index} className="w-2 h-2 rounded-full bg-amber-300 opacity-50 transition-all duration-300 hover:opacity-100 hover:scale-125 cursor-pointer" aria-label={`Go to slide ${index+1}`} />
          ))}
        </div>

        <style jsx>{`
          @keyframes marqueeScroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  );
}
