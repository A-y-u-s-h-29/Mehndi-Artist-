// src/pages/Home.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleForm = () => {
    navigate("/mehndi-form");
  };

  const features = [
    {
      icon: "🎨",
      title: "Professional Bridal Mehndi",
      description: "Expert bridal mehndi designs crafted with precision for weddings, engagements, and special ceremonies."
    },
    {
      icon: "👑",
      title: "Arabic, Indian & Pakistani Styles",
      description: "Choose from Arabic, Indian, Pakistani, and modern fusion mehndi patterns tailored to your style."
    },
    {
      icon: "⏱️",
      title: "Deep & Long-Lasting Henna",
      description: "We use premium natural henna for a long-lasting, dark, and rich color."
    },
    {
      icon: "💎",
      title: "100% Natural Mehndi",
      description: "Chemical-free mehndi cones mixed with essential oils for safe, skin-friendly application."
    }
  ];

  const designStyles = [
    {
      name: "Arabic Mehndi",
      image: "/images/me2.jpeg",
      description: "Elegant floral patterns with bold outlines, perfect for modern weddings."
    },
    {
      name: "Indian Mehndi",
      image: "/images/me1.avif",
      description: "Intricate traditional designs featuring peacocks, flowers, and detailed motifs."
    },
    {
      name: "Pakistani Mehndi",
      image: "/images/me4.jpeg",
      description: "Geometric and Islamic art-inspired patterns ideal for engagement and wedding events."
    },
    {
      name: "Modern Fusion",
      image: "/images/me5.jpeg",
      description: "Contemporary mehndi designs combining Indian, Arabic, and creative motifs."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">

      {/* HERO SECTION */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                Professional Mehndi Artist
              </div>

              {/* IMPROVED H1 FOR GOOGLE ADS */}
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Book the Best{" "}
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Bridal & Party Mehndi Artist
                </span>{" "}
                Near You
              </h1>

              {/* IMPROVED PARAGRAPH FOR CORRECT KEYWORDS */}
              <p className="text-xl text-gray-600 mb-8">
                Get beautifully crafted Bridal Mehndi, Engagement Mehndi, Party Mehndi, and festival henna designs. 
                Choose from Arabic, Indian, Pakistani, and Modern Fusion mehndi styles from a professional mehndi artist.
              </p>

              {/* CTA BUTTON */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  className="group relative bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-2xl overflow-hidden"
                  onClick={handleForm}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  <span className="flex items-center justify-center gap-3 relative z-10">
                    Book Your Mehndi Artist
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            {/* RIGHT IMAGES */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {designStyles.map((style, index) => (
                  <div
                    key={index}
                    className="group relative bg-white rounded-2xl border border-amber-200 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
                  >
                    <div className="aspect-square">
                      <img 
                        src={style.image} 
                        alt={`${style.name} Bridal Mehndi Design - Professional Henna Artist`} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="bg-white/50 backdrop-blur-sm py-20">
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our{" "}
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Mehndi Services
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer high-quality bridal, engagement, party, and festival mehndi with deep color and premium natural henna.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group text-center bg-white rounded-2xl border border-amber-200/60 p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* NEW: MEHNDI SERVICES SECTION (Boosts Google Ads Keyword Relevancy) */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl font-bold text-gray-900 text-center mb-10">
            Our <span className="text-amber-600">Mehndi Services</span>
          </h2>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-lg text-gray-700 font-medium">
            <li>✔ Bridal Mehndi Artist</li>
            <li>✔ Party Mehndi Services</li>
            <li>✔ Engagement Mehndi</li>
            <li>✔ Arabic Mehndi</li>
            <li>✔ Indian Traditional Mehndi</li>
            <li>✔ Pakistani & Gulf Style Mehndi</li>
            <li>✔ Festival Henna (Karwa Chauth, Teej, Eid)</li>
            <li>✔ Kids & Family Mehndi</li>
          </ul>

        </div>
      </div>

    </div>
  );
}
