import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Coffee Particles */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-[#D2691E] animate-float"
            style={{
              width: `${Math.random() * 20 + 10}px`,
              height: `${Math.random() * 20 + 10}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.3,
              animationDuration: `${Math.random() * 10 + 15}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>
      
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 ease-out"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 24, 16, 0.7), rgba(45, 24, 16, 0.5)), url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiB2aWV3Qm94PSIwIDAgMTkyMCAxMDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSIjOEI0NTEzIi8+CjxjaXJjbGUgY3g9IjQ4MCIgY3k9IjI3MCIgcj0iNDAiIGZpbGw9IiM0QTJDMTciIG9wYWNpdHk9IjAuNiIvPgo8Y2lyY2xlIGN4PSIxNDQwIiBjeT0iODEwIiByPSI2MCIgZmlsbD0iIzJEMTgxMCIgb3BhY2l0eT0iMC40Ii8+CjxjaXJjbGUgY3g9IjMyMCIgY3k9IjY0MCIgcj0iMzAiIGZpbGw9IiNEMjY5MUUiIG9wYWNpdHk9IjAuMyIvPgo8Y2lyY2xlIGN4PSIxNjAwIiBjeT0iMjcwIiByPSI1MCIgZmlsbD0iIzRBMkMxNyIgb3BhY2l0eT0iMC41Ii8+CjxjaXJjbGUgY3g9IjgwMCIgY3k9IjQ1MCIgcj0iMjAiIGZpbGw9IiNGNUY1REMiIG9wYWNpdHk9IjAuNyIvPgo8L3N2Zz4K')`,
          transform: `translateY(${scrollY * 0.4}px)`
        }}
      />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full border-4 border-[#D2691E]/20 animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/4 w-24 h-24 rounded-full border-4 border-[#F5F5DC]/20 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="mb-6 overflow-hidden">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight inline-block bg-clip-text text-transparent bg-gradient-to-r from-white via-[#F5F5DC] to-white animate-gradient">
            ELFOUR Coffee
          </h1>
        </div>
        <p className="text-xl sm:text-2xl lg:text-3xl mb-8 font-light text-[#F5F5DC]">
          Where Every Cup Tells a Story
        </p>
        <p className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto text-white/90">
          Experience the perfect blend of premium coffee beans, artisanal brewing, and cozy atmosphere that makes every moment memorable.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#menu"
            className="bg-gradient-to-r from-[#D2691E] to-[#B8521A] hover:from-[#B8521A] hover:to-[#D2691E] text-white px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 transform"
          >
            Explore Our Menu
          </a>
          <a
            href="#story"
            className="border-2 border-white/80 text-white hover:bg-white/10 hover:border-white hover:text-white px-8 py-3 rounded-full text-lg font-medium transition-all duration-300 hover:shadow-lg"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
