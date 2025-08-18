import Image from "next/image";
import { useState } from "react";

const coffeeItems = [
  {
    id: 1,
    name: "Ethiopian Single Origin",
    description: "Rich, fruity notes with a bright acidity and floral aroma",
    price: "$4.50",
    tags: ["Single Origin", "Light Roast"],
    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjOEI0NTEzIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjE1MCIgcj0iODAiIGZpbGw9IiM0QTJDMTciLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTUwIiByPSI2MCIgZmlsbD0iIzJEMTgxMCIvPgo8dGV4dCB4PSIxNTAiIHk9IjE2MCIgZm9udC1mYW1pbHk9InNlcmlmIiBmb250LXNpemU9IjE4IiBmaWxsPSIjRjVGNURDIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Db2ZmZWU8L3RleHQ+Cjwvc3ZnPgo="
  },
  {
    id: 2,
    name: "Colombian Supreme",
    description: "Smooth, well-balanced with chocolate undertones and nutty finish",
    price: "$4.25",
    tags: ["Medium Roast", "Bestseller"],
    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjNEEyQzE3Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjE1MCIgcj0iODAiIGZpbGw9IiMyRDE4MTAiLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTUwIiByPSI2MCIgZmlsbD0iIzFBMTAwOCIvPgo8dGV4dCB4PSIxNTAiIHk9IjE2MCIgZm9udC1mYW1pbHk9InNlcmlmIiBmb250LXNpemU9IjE4IiBmaWxsPSIjRjVGNURDIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Db2ZmZWU8L3RleHQ+Cjwvc3ZnPgo="
  },
  {
    id: 3,
    name: "Italian Espresso Blend",
    description: "Bold, intense flavor with a perfect crema and lasting aftertaste",
    price: "$4.00",
    tags: ["Dark Roast", "Espresso"],
    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMkQxODEwIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjE1MCIgcj0iODAiIGZpbGw9IiMxQTEwMDgiLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTUwIiByPSI2MCIgZmlsbD0iIzBGMDgwNSIvPgo8dGV4dCB4PSIxNTAiIHk9IjE2MCIgZm9udC1mYW1pbHk9InNlcmlmIiBmb250LXNpemU9IjE4IiBmaWxsPSIjRjVGNURDIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Db2ZmZWU8L3RleHQ+Cjwvc3ZnPgo="
  },
  {
    id: 4,
    name: "Caramel Macchiato",
    description: "Sweet and creamy with vanilla syrup and caramel drizzle",
    price: "$5.25",
    tags: ["Specialty", "Sweet"],
    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRDI2OTFFIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjE1MCIgcj0iODAiIGZpbGw9IiNGNUY1REMiLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTUwIiByPSI2MCIgZmlsbD0iI0VFRUVEQiIvPgo8dGV4dCB4PSIxNTAiIHk9IjE2MCIgZm9udC1mYW1pbHk9InNlcmlmIiBmb250LXNpemU9IjE4IiBmaWxsPSIjMkQxODEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Db2ZmZWU8L3RleHQ+Cjwvc3ZnPgo="
  },
  {
    id: 5,
    name: "French Vanilla Latte",
    description: "Smooth espresso with steamed milk and French vanilla flavoring",
    price: "$5.00",
    tags: ["Specialty", "Creamy"],
    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjVGNURDIi8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjE1MCIgcj0iODAiIGZpbGw9IiNFRUVFREIiLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTUwIiByPSI2MCIgZmlsbD0iI0U2RTZEMCIvPgo8dGV4dCB4PSIxNTAiIHk9IjE2MCIgZm9udC1mYW1pbHk9InNlcmlmIiBmb250LXNpemU9IjE4IiBmaWxsPSIjMkQxODEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Db2ZmZWU8L3RleHQ+Cjwvc3ZnPgo="
  },
  {
    id: 6,
    name: "Mocha Delight",
    description: "Rich chocolate and coffee blend topped with whipped cream",
    price: "$5.50",
    tags: ["Specialty", "Chocolate"],
    image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjNjQyODE4Ii8+CjxjaXJjbGUgY3g9IjE1MCIgY3k9IjE1MCIgcj0iODAiIGZpbGw9IiM0QTJDMTciLz4KPGNpcmNsZSBjeD0iMTUwIiBjeT0iMTUwIiByPSI2MCIgZmlsbD0iIzJEMTgxMCIvPgo8dGV4dCB4PSIxNTAiIHk9IjE2MCIgZm9udC1mYW1pbHk9InNlcmlmIiBmb250LXNpemU9IjE4IiBmaWxsPSIjRjVGNURDIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Db2ZmZWU8L3RleHQ+Cjwvc3ZnPgo="
  }
];

const categories = [
  { id: "all", name: "All" },
  { id: "single-origin", name: "Single Origin" },
  { id: "specialty", name: "Specialty" },
  { id: "bestseller", name: "Bestsellers" }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const filteredItems = coffeeItems.filter(item => {
    if (activeCategory === "all") return true;
    if (activeCategory === "single-origin") return item.tags.includes("Single Origin");
    if (activeCategory === "specialty") return item.tags.includes("Specialty");
    if (activeCategory === "bestseller") return item.tags.includes("Bestseller");
    return true;
  });

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-white to-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="h-1 w-24 bg-[#D2691E] mx-auto"></div>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#2D1810] mt-4 mb-2">
              Our Coffee Menu
            </h2>
            <div className="h-1 w-24 bg-[#D2691E] mx-auto"></div>
          </div>
          <p className="text-lg text-[#4A4A4A] max-w-2xl mx-auto">
            Discover our carefully curated selection of premium coffee blends, each crafted with passion and expertise to deliver an exceptional taste experience.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category.id 
                ? 'bg-[#D2691E] text-white shadow-md transform scale-105' 
                : 'bg-white text-[#4A4A4A] hover:bg-[#FFF8F0] border border-[#D2691E]/20'}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="aspect-square overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-[#D2691E] text-white px-3 py-1 rounded-full font-bold shadow-md">
                  {item.price}
                </div>
              </div>
              <div className="p-6 relative">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {item.tags.map((tag, index) => (
                    <span key={index} className="text-xs bg-[#FFF8F0] text-[#8B4513] px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-xl font-bold text-[#2D1810] mb-2 group-hover:text-[#D2691E] transition-colors">
                  {item.name}
                </h3>
                <p className="text-[#4A4A4A] leading-relaxed">
                  {item.description}
                </p>
                
                {/* Order Button - Appears on Hover */}
                <div className={`mt-4 transition-opacity duration-300 ${hoveredItem === item.id ? 'opacity-100' : 'opacity-0'}`}>
                  <button className="w-full bg-[#D2691E]/90 hover:bg-[#D2691E] text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 bg-[#FFF8F0] p-8 rounded-2xl shadow-inner max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-[#2D1810] mb-4">Ready to Experience These Amazing Flavors?</h3>
          <p className="text-[#4A4A4A] mb-6 max-w-2xl mx-auto">
            Order now via WhatsApp and enjoy our premium coffee delivered to your doorstep or reserve a table at our coffee house.
          </p>
          <button className="bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#128C7E] hover:to-[#25D366] text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 hover:shadow-lg transform hover:scale-105 flex items-center gap-3 mx-auto">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            Order via WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
