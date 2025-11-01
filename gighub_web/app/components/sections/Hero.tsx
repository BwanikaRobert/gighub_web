export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
          
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Find Local <span className="text-orange-500">Service Providers</span> in Minutes
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Connect with verified professionals for plumbing, electrical work, cleaning, repairs, and more. Pay securely and chat in real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <button className="bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-600 transition font-semibold text-lg flex items-center justify-center shadow-lg hover:shadow-xl">
                Download on App Store
              </button> */}
              <button className="bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition font-semibold text-lg flex items-center justify-center shadow-lg hover:shadow-xl">
                Get it on Google Play
              </button>
            </div>
            {/* <div className="mt-8 flex items-center space-x-8">
              <div>
                <div className="text-3xl font-bold text-gray-900">5,000+</div>
                <div className="text-gray-600">Service Providers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">15,000+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">4.8★</div>
                <div className="text-gray-600">Average Rating</div>
              </div>
            </div> */}
          </div>
          <div className="relative">
            <div className="relative z-10 bg-linear-to-br from-orange-400 to-orange-600 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-500 rounded-full"></div>
                  <div>
                    <div className="font-semibold">Johns Plumbing</div>
                    <div className="text-sm text-gray-500">⭐ 4.9 (234 reviews)</div>
                  </div>
                </div>
                <div className="text-sm text-gray-600">Available for emergency repairs</div>
                <div className="flex space-x-2">
                  <button className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold">Book Now</button>
                  <button className="flex-1 border-2 border-gray-300 py-2 rounded-lg font-semibold">Message</button>
                </div>
              </div>
            </div>
            <div className="absolute top-10 -right-4 w-32 h-32 bg-orange-200 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-4 w-32 h-32 bg-orange-300 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
