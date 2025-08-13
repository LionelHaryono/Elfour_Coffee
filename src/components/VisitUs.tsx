import { useState } from 'react';

export default function VisitUs() {
  type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  
  const [activeDay, setActiveDay] = useState<DayOfWeek>('Monday');

  const hours: Record<DayOfWeek, string> = {
    Monday: '7:00 AM - 8:00 PM',
    Tuesday: '7:00 AM - 8:00 PM',
    Wednesday: '7:00 AM - 8:00 PM',
    Thursday: '7:00 AM - 8:00 PM',
    Friday: '7:00 AM - 8:00 PM',
    Saturday: '8:00 AM - 9:00 PM',
    Sunday: '9:00 AM - 7:00 PM',
  };

  return (
    <section id="visit" className="py-20 bg-gradient-to-b from-white to-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2D1810] mb-4 relative inline-block">
            Visit Our Coffee House
            <span className="absolute -bottom-2 left-0 right-0 mx-auto w-24 h-1 bg-gradient-to-r from-[#D2691E] to-[#E6CCB2]"></span>
          </h2>
          <p className="text-lg text-[#4A4A4A] max-w-2xl mx-auto mt-6">
            Come and experience the warm atmosphere of ELFOUR Coffee. We&apos;re located in the heart of the city, ready to serve you the perfect cup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-xl shadow-lg p-8 h-full transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-[#2D1810] mb-6 relative inline-block">
                Find Us Here
                <span className="absolute -bottom-1 left-0 w-12 h-1 bg-[#D2691E]"></span>
              </h3>
              
              {/* Enhanced Map Placeholder */}
              <div className="bg-gradient-to-br from-[#E6CCB2] to-[#FFF8F0] rounded-lg aspect-video mb-6 flex items-center justify-center relative overflow-hidden shadow-inner">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDUwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjOEI0NTEzIi8+CjxyZWN0IHg9IjUwIiB5PSI1MCIgd2lkdGg9IjQwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiM0QTJDMTciIG9wYWNpdHk9IjAuOCIvPgo8cGF0aCBkPSJNMTAwIDEwMEwyMDAgMTUwTDMwMCAxMDBMMzUwIDIwMEwyMDAgMjAwTDUwIDIwMFoiIGZpbGw9IiMyRDE4MTAiIG9wYWNpdHk9IjAuNiIvPgo8Y2lyY2xlIGN4PSIyNTAiIGN5PSIxNTAiIHI9IjIwIiBmaWxsPSIjRDI2OTFFIi8+Cjx0ZXh0IHg9IjI1MCIgeT0iMjgwIiBmb250LWZhbWlseT0ic2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiNGNUY1REMiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkVMRk9VUiBDb2ZmZWU8L3RleHQ+Cjwvc3ZnPgo=')`
                  }}
                />
                <div className="relative z-10 text-center text-white">
                  <div className="w-10 h-10 bg-[#D2691E] rounded-full mx-auto mb-2 flex items-center justify-center animate-pulse">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div className="text-sm font-medium bg-[#D2691E]/80 backdrop-blur-sm px-3 py-1 rounded-full">ELFOUR Coffee Location</div>
                </div>
              </div>

              <div className="text-center text-[#4A4A4A] bg-[#FFF8F0] p-3 rounded-lg">
                <p className="text-sm font-medium">Interactive Google Maps will be embedded here</p>
                <button className="text-xs mt-2 text-[#D2691E] hover:text-[#8B4513] transition-colors flex items-center justify-center gap-1 mx-auto">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  View in Google Maps
                </button>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="order-1 lg:order-2">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-[#2D1810] mb-6 relative inline-block">
                  Contact Information
                  <span className="absolute -bottom-1 left-0 w-12 h-1 bg-[#D2691E]"></span>
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-md transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="w-10 h-10 bg-[#D2691E] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#2D1810] mb-1">Address</h4>
                      <p className="text-[#4A4A4A]">
                        123 Coffee Street<br />
                        Downtown District<br />
                        City, State 12345
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-md transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="w-10 h-10 bg-[#D2691E] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#2D1810] mb-1">Phone</h4>
                      <p className="text-[#4A4A4A]">+1 (555) 123-COFFEE</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-md transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="w-10 h-10 bg-[#D2691E] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#2D1810] mb-1">Email</h4>
                      <p className="text-[#4A4A4A]">hello@elfourcoffee.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h4 className="text-xl font-bold text-[#2D1810] mb-4 relative inline-block">
                  Opening Hours
                  <span className="absolute -bottom-1 left-0 w-8 h-1 bg-[#D2691E]"></span>
                </h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  {Object.keys(hours).map((day) => (
                    <button
                      key={day}
                      onClick={() => setActiveDay(day as DayOfWeek)}
                      className={`px-2 py-1 text-xs rounded-full transition-colors ${activeDay === day ? 'bg-[#D2691E] text-white' : 'bg-[#E6CCB2]/30 text-[#4A4A4A] hover:bg-[#E6CCB2]/50'}`}
                    >
                      {day.substring(0, 3)}
                    </button>
                  ))}
                </div>
                <div className="space-y-2 text-[#4A4A4A]">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-[#FFF8F0]">
                    <span className="font-medium">{activeDay}</span>
                    <span className="font-bold text-[#D2691E]">{hours[activeDay as DayOfWeek]}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button className="w-full bg-[#25D366] hover:bg-[#22c35e] text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                  Contact Us on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
