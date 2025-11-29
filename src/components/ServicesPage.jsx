import AllMehndiCards from "./MehndiArtistProfile";


export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Our Mehndi Services</h1>
          <p className="text-gray-600">Choose from our premium range of mehndi services</p>
        </div>
       <AllMehndiCards/>
      </div>
    </div>
  );
}