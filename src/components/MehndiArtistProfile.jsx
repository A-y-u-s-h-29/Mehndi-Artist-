// src/components/AllMehndiCards.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AllMehndiCards() {
  const navigate = useNavigate();

  const services = [
    {
      id: 1,
      type: "bridal",
      emoji: "👰",
      name: "Bridal Mehndi Designs",
      price: "₹5,100",
      image: "/images/me1.jpeg",
      description: "Exquisite bridal mehndi designs for weddings and engagements.",
      features: ["Full arms & legs coverage", "Intricate traditional patterns", "Long-lasting natural henna"]
    },
    {
      id: 2,
      type: "festival",
      emoji: "🎆",
      name: "Festival Mehndi",
      price: "₹800",
      image: "/images/me4.jpeg",
      description: "Beautiful mehndi designs perfect for festivals and celebrations.",
      features: ["Hand & palm designs", "Quick application", "Traditional motifs"]
    },
    {
      id: 3,
      type: "custom",
      emoji: "🎨",
      name: "Custom Mehndi Designs",
      price: "₹1,500",
      image: "/images/me6.jpeg",
      description: "Personalized mehndi patterns tailored to your choice and theme.",
      features: ["Unique patterns", "Theme-based designs", "Creative and modern"]
    },
    {
      id: 4,
      type: "party",
      emoji: "🎉",
      name: "Party Mehndi",
      price: "₹1,200",
      image: "/images/me1.avif",
      description: "Trendy mehndi designs ideal for parties and social events.",
      features: ["Modern patterns", "Quick drying", "Stylish contemporary designs"]
    }
  ];

  const handleForm = () => {
    navigate("/mehndi-form");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {services.map((service) => (
        <ServiceCard 
          key={service.id} 
          service={service} 
          handleForm={handleForm}
        />
      ))}
    </div>
  );
}

// Individual Service Card Component
function ServiceCard({ service, handleForm }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="w-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-amber-100 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div className="relative h-52 bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
        <img src={service.image} alt={`${service.name} – Professional Mehndi Design`} className="h-52 w-full object-cover" />

        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-amber-900 font-bold px-3 py-1 rounded-full text-sm shadow-lg">
          {service.price}
        </div>

        {/* Type Badge */}
        <div className="absolute top-3 left-3 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
          {service.emoji} {service.type.charAt(0).toUpperCase() + service.type.slice(1)} Mehndi
        </div>
      </div>

      {/* Text Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{service.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{service.description}</p>

        {/* Features */}
        <div className="mb-4">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-center text-xs text-gray-600 mb-1">
              <div className="w-1 h-1 bg-amber-500 rounded-full mr-2"></div>
              {feature}
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button 
            onClick={handleForm}
            className="flex-1 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold py-2 px-3 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105 active:scale-95"
          >
            Book This Mehndi Design
          </button>

          <a 
  href="tel:+918368183354"
  className="flex-1 border border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white text-sm font-semibold py-2 px-3 rounded-lg text-center transition-all duration-300 hover:shadow-lg transform hover:scale-105 active:scale-95"
>
  Call Now to Book
</a>

        </div>
      </div>

      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent pointer-events-none rounded-2xl"></div>
      )}
    </div>
  );
}
