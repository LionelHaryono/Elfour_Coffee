import { useEffect, useRef } from 'react';

export default function Story() {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      const statElements = statsRef.current.querySelectorAll('.stat-item');
      statElements.forEach((el) => observer.observe(el as Element));
    }

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="py-20 bg-gradient-to-b from-[#FFF8F0] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-6">
            <div className="inline-block">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#2D1810] mb-2 relative">
                Our Coffee Story
                <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-to-r from-[#D2691E] to-[#E6CCB2]"></span>
              </h2>
            </div>
            <div className="space-y-6 text-[#4A4A4A] text-lg leading-relaxed">
              <p>
                ELFOUR Coffee was born from a simple yet profound belief: that every cup of coffee should be an experience worth savoring. Our journey began with a passion for discovering the world&apos;s finest coffee beans and sharing their unique stories with fellow coffee enthusiasts.
              </p>
              <p>
                We work directly with coffee farmers from around the globe, building relationships based on trust, quality, and sustainability. From the volcanic soils of Ethiopia to the high-altitude plantations of Colombia, we source only the most exceptional beans that meet our exacting standards.
              </p>
              <p>
                Our master roasters bring decades of experience to every batch, carefully crafting each blend to highlight the unique characteristics of its origin. Whether you prefer the bright, fruity notes of a single-origin Ethiopian or the bold, chocolatey richness of our Italian blend, every cup at ELFOUR Coffee tells a story of dedication, craftsmanship, and authentic flavor.
              </p>
              <p>
                But our story isn&apos;t just about coffee&mdash;it&apos;s about community. We&apos;ve created a space where people can connect, create, and find comfort in the simple pleasure of a perfectly brewed cup. Every visit to ELFOUR Coffee is an invitation to be part of our growing family.
              </p>
            </div>
            <div className="pt-4">
              <button className="group relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-medium text-[#2D1810] transition duration-300 ease-out border-2 border-[#D2691E] rounded-md shadow-md">
                <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-[#D2691E] group-hover:translate-x-0 ease">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
                <span className="absolute flex items-center justify-center w-full h-full text-[#D2691E] transition-all duration-300 transform group-hover:translate-x-full ease">Read Our Full Story</span>
                <span className="relative invisible">Read Our Full Story</span>
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2" ref={imageRef}>
            <div className="relative">
              <div 
                className="aspect-[4/5] rounded-2xl bg-cover bg-center shadow-2xl transform transition-all duration-500 hover:scale-[1.02] opacity-0 translate-y-8 animate-fade-in"
                style={{
                  backgroundImage: `linear-gradient(rgba(45, 24, 16, 0.1), rgba(45, 24, 16, 0.1)), url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNTAwIiBmaWxsPSIjOEI0NTEzIi8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjI1MCIgcj0iMTAwIiBmaWxsPSIjNEEyQzE3IiBvcGFjaXR5PSIwLjgiLz4KPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTUwIiByPSI0MCIgZmlsbD0iIzJEMTgxMCIgb3BhY2l0eT0iMC42Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjM1MCIgcj0iNjAiIGZpbGw9IiNEMjY5MUUiIG9wYWNpdHk9IjAuNCIvPgo8Y2lyY2xlIGN4PSI1MCIgY3k9IjQwMCIgcj0iMjAiIGZpbGw9IiNGNUY1REMiIG9wYWNpdHk9IjAuNyIvPgo8Y2lyY2xlIGN4PSIzNTAiIGN5PSIxMDAiIHI9IjMwIiBmaWxsPSIjNEEyQzE3IiBvcGFjaXR5PSIwLjUiLz4KPHRleHQgeD0iMjAwIiB5PSIyNjAiIGZvbnQtZmFtaWx5PSJzZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0Y1RjVEQyIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Q29mZmVlIEJlYW5zPC90ZXh0Pgo8L3N2Zz4K')`,
                  animationDelay: '0.2s'
                }}
              >
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#D2691E] rounded-full opacity-20 transform transition-all duration-300 hover:scale-110"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#4A2C17] rounded-full opacity-15 transform transition-all duration-300 hover:scale-110"></div>
              
              {/* Coffee steam animation */}
              <div className="absolute top-10 left-1/2 transform -translate-x-1/2">
                <div className="steam-container">
                  <div className="steam steam-one"></div>
                  <div className="steam steam-two"></div>
                  <div className="steam steam-three"></div>
                  <div className="steam steam-four"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="mt-20 pt-16 border-t border-[#D2691E]/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Happy Customers', delay: 0 },
              { value: '15+', label: 'Coffee Origins', delay: 0.2 },
              { value: '25+', label: 'Unique Blends', delay: 0.4 },
              { value: '5', label: 'Years Experience', delay: 0.6 }
            ].map((stat, index) => (
              <div key={index} className="stat-item p-6 bg-white rounded-xl shadow-lg transform transition-all duration-500 opacity-0 translate-y-8 hover:shadow-xl hover:-translate-y-1 animate-fade-in" style={{ animationDelay: `${stat.delay}s` }}>
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FFF8F0] flex items-center justify-center">
                  {index === 0 && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#D2691E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#D2691E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#D2691E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  )}
                  {index === 3 && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#D2691E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-[#2D1810] mb-2">{stat.value}</div>
                <div className="text-[#4A4A4A] font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
