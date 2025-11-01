export default function CTA() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-orange-600">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Download GigHub today and connect with trusted service providers in your area
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* <button className="bg-white text-orange-500 px-8 py-4 rounded-full hover:bg-gray-100 transition font-semibold text-lg shadow-xl">
            Download on App Store
          </button> */}
          <button className="bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition font-semibold text-lg shadow-xl">
            Get it on Google Play
          </button>
        </div>
      </div>
    </section>
  );
}
