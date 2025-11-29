import React, { useState } from 'react';

const MehndiBookingForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventDate: '',
    peopleCount: '',
    mehndiType: 'both',
    designStyle: 'traditional',
    venueAddress: '',
    state: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const WEB3FORMS_KEY = "cc90f236-15d6-4540-b329-bec6b0fda1da";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const submissionData = {
      access_key: WEB3FORMS_KEY,
      ...formData
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(submissionData)
      });

      if (response.ok) {
        setIsSubmitted(true);

        setFormData({
          fullName: '',
          email: '',
          phone: '',
          eventDate: '',
          peopleCount: '',
          mehndiType: 'both',
          designStyle: 'traditional',
          venueAddress: '',
          state: ''
        });
      } else {
        alert("Something went wrong! Please try again.");
      }

    } catch (error) {
      console.error(error);
      alert("Error submitting the form.");
    }

    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-12 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Booking Confirmed!</h2>
          <p className="text-amber-700 mb-6">
            Thank you for your booking request. We will contact you shortly.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-full transition-colors"
          >
            Book Another Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Book Your Mehndi Celebration
          </h1>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            Fill in the details below and we'll create a beautiful mehndi experience for your special occasion
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="md:flex">

            <div className="md:w-2/5 bg-gradient-to-br from-amber-100 to-rose-100 p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-amber-200 rounded-full flex items-center justify-center">
                  <span className="text-4xl">🌺</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-900 mb-4">Let's Create Magic</h3>
                <p className="text-amber-700">
                  Share your celebration details and we'll design the perfect mehndi experience for you.
                </p>
              </div>
            </div>

            {/* FORM */}
            <div className="md:w-3/5 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Personal Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-amber-900 font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-amber-900 font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-amber-900 font-semibold mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                      placeholder="+91 9876543210"
                    />
                  </div>

                  <div>
                    <label className="block text-amber-900 font-semibold mb-2">Event Date</label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                    />
                  </div>
                </div>

                {/* STATE SELECTION */}
                <div>
                  <label className="block text-amber-900 font-semibold mb-2">State</label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                  >
                    <option value="">Select your state</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Bihar">Bihar</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Jharkhand">Jharkhand</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Assam">Assam</option>
                  </select>
                </div>

                {/* Mehndi details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-amber-900 font-semibold mb-2">Number of People</label>
                    <select
                      name="peopleCount"
                      value={formData.peopleCount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                    >
                      <option value="">Select number</option>
                      <option value="1">1 Person</option>
                      <option value="2-5">2-5 People</option>
                      <option value="6-10">6-10 People</option>
                      <option value="11-20">11-20 People</option>
                      <option value="20+">20+ People</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-amber-900 font-semibold mb-2">Mehndi Application</label>
                    <select
                      name="mehndiType"
                      value={formData.mehndiType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                    >
                      <option value="hands">Hands Only</option>
                      <option value="feet">Feet Only</option>
                      <option value="both">Both Hands & Feet</option>
                      <option value="partial">Partial Design</option>
                      <option value="full">Full Arm/Leg</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-amber-900 font-semibold mb-2">Design Style</label>
                  <select
                    name="designStyle"
                    value={formData.designStyle}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                  >
                    <option value="traditional">Traditional Indian</option>
                    <option value="arabic">Arabic</option>
                    <option value="modern">Modern/Fusion</option>
                    <option value="bridal">Bridal Special</option>
                    <option value="custom">Custom Design</option>
                  </select>
                </div>

                <div>
                  <label className="block text-amber-900 font-semibold mb-2">Venue Address</label>
                  <input
                    type="text"
                    name="venueAddress"
                    value={formData.venueAddress}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-xl"
                    placeholder="Venue address"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-amber-500 to-rose-500 text-white font-bold py-4 px-6 rounded-xl"
                >
                  {isSubmitting ? "Submitting..." : "Book My Mehndi Session"}
                </button>

              </form>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default MehndiBookingForm;
