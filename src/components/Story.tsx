export default function Story() {
  return (
    <section id="story" className="py-20 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2D1810] mb-6">
              Our Coffee Story
            </h2>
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
            <div className="mt-8">
              <div className="inline-flex items-center gap-4 text-[#D2691E] font-medium">
                <div className="w-12 h-0.5 bg-[#D2691E]"></div>
                <span>Crafted with Passion Since 2020</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div 
                className="aspect-[4/5] rounded-lg bg-cover bg-center shadow-xl"
                style={{
                  backgroundImage: `linear-gradient(rgba(45, 24, 16, 0.1), rgba(45, 24, 16, 0.1)), url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNTAwIiBmaWxsPSIjOEI0NTEzIi8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjI1MCIgcj0iMTAwIiBmaWxsPSIjNEEyQzE3IiBvcGFjaXR5PSIwLjgiLz4KPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTUwIiByPSI0MCIgZmlsbD0iIzJEMTgxMCIgb3BhY2l0eT0iMC42Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjM1MCIgcj0iNjAiIGZpbGw9IiNEMjY5MUUiIG9wYWNpdHk9IjAuNCIvPgo8Y2lyY2xlIGN4PSI1MCIgY3k9IjQwMCIgcj0iMjAiIGZpbGw9IiNGNUY1REMiIG9wYWNpdHk9IjAuNyIvPgo8Y2lyY2xlIGN4PSIzNTAiIGN5PSIxMDAiIHI9IjMwIiBmaWxsPSIjNEEyQzE3IiBvcGFjaXR5PSIwLjUiLz4KPHRleHQgeD0iMjAwIiB5PSIyNjAiIGZvbnQtZmFtaWx5PSJzZXJpZiIgZm9udC1zaXplPSIyNCIgZmlsbD0iI0Y1RjVEQyIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Q29mZmVlIEJlYW5zPC90ZXh0Pgo8L3N2Zz4K')`
                }}
              >
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#D2691E] rounded-full opacity-20"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#4A2C17] rounded-full opacity-15"></div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-16 border-t border-[#D2691E]/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#2D1810] mb-2">500+</div>
              <div className="text-[#4A4A4A] font-medium">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#2D1810] mb-2">15+</div>
              <div className="text-[#4A4A4A] font-medium">Coffee Origins</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#2D1810] mb-2">25+</div>
              <div className="text-[#4A4A4A] font-medium">Unique Blends</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#2D1810] mb-2">5</div>
              <div className="text-[#4A4A4A] font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
