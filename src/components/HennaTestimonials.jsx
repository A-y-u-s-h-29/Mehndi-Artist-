import React from 'react';

const HennaTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "Best Mehndi Artistry's bridal mehndi designs were stunning for our wedding! Every detail was perfect, and guests complimented my henna. Truly professional henna artists!",
      author: "Aisha & Rahul"
    },
    {
      id: 2,
      rating: 5,
      text: "Festival henna designs were beautiful and relaxing! Best Mehndi Artistry team made our celebration elegant with unique mehndi patterns.",
      author: "Nisha & Arjun"
    },
    {
      id: 3,
      rating: 5,
      text: "Custom mehndi designs exceeded our expectations! Creative patterns and professional service made our special day memorable.",
      author: "Priya & Sameer"
    }
  ];

  const StarRating = ({ rating }) => (
    <div className="flex justify-center mb-3" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg 
          key={i}
          className={`w-5 h-5 ${i < rating ? 'text-amber-500' : 'text-amber-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );

  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Client Testimonials – Best Mehndi Artistry
          </h2>
          <p className="text-gray-600 text-lg">Hear what our satisfied clients say about our bridal, festival, and custom henna designs.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <article 
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl relative"
            >
              <div className="p-6">
                <StarRating rating={testimonial.rating} />
                <p className="text-amber-800 italic text-lg leading-relaxed mb-6">"{testimonial.text}"</p>
                <footer className="text-center border-t border-amber-100 pt-4">
                  <p className="font-semibold text-amber-900 text-lg">{testimonial.author}</p>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HennaTestimonials;
