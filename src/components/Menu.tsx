import Image from "next/image";
import { useState } from "react";

const coffeeItems = [
  {
    id: 1,
    name: "EL FOUR ICED COFFEE",
    description: "Our signature iced coffee with a smooth, rich flavor",
    price: "$4.50",
    tags: ["Signature", "Iced"],
    image: "/images/menu/el-four-iced-coffee.svg"
  },
  {
    id: 2,
    name: "BUTTERSCOTCH",
    description: "Sweet butterscotch flavor blended with our premium coffee",
    price: "$4.75",
    tags: ["Sweet", "Specialty"],
    image: "/images/menu/butterscotch.svg"
  },
  {
    id: 3,
    name: "ICED AMERICANO",
    description: "Bold espresso shots topped with cold water for a refreshing drink",
    price: "$4.00",
    tags: ["Classic", "Strong"],
    image: "/images/menu/iced-americano.svg"
  },
  {
    id: 4,
    name: "ICED CAPPUCINO",
    description: "Chilled version of the classic cappuccino with perfect milk foam",
    price: "$4.50",
    tags: ["Classic", "Creamy"],
    image: "/images/menu/iced-cappucino.svg"
  },
  {
    id: 5,
    name: "ES KOPI PANDAN",
    description: "Indonesian-inspired coffee with fragrant pandan flavor",
    price: "$5.00",
    tags: ["Specialty", "International"],
    image: "/images/menu/es-kopi-pandan.svg"
  },
  {
    id: 6,
    name: "ICED HAZELNUT LATTE",
    description: "Smooth espresso with milk and rich hazelnut flavor",
    price: "$5.25",
    tags: ["Specialty", "Nutty"],
    image: "/images/menu/iced-hazelnut-latte.svg"
  },
  {
    id: 7,
    name: "ICED CARAMEL LATTE",
    description: "Espresso with milk and sweet caramel, served over ice",
    price: "$5.25",
    tags: ["Sweet", "Bestseller"],
    image: "/images/menu/iced-caramel-latte.svg"
  },
  {
    id: 8,
    name: "CREAM CHEESE",
    description: "Unique coffee blend topped with creamy cheese foam",
    price: "$5.50",
    tags: ["Specialty", "Creamy"],
    image: "/images/menu/cream-cheese.svg"
  },
  {
    id: 9,
    name: "CARAMEL MACHIATO",
    description: "Vanilla-flavored espresso with caramel drizzle and milk",
    price: "$5.50",
    tags: ["Sweet", "Specialty"],
    image: "/images/menu/caramel-machiato.svg"
  },
  {
    id: 10,
    name: "KOKA ICED COFFEE",
    description: "Special blend with a unique twist on traditional iced coffee",
    price: "$4.75",
    tags: ["Signature", "Refreshing"],
    image: "/images/menu/koka-iced-coffee.svg"
  },
  {
    id: 11,
    name: "ICED LATTE",
    description: "Classic espresso with cold milk over ice",
    price: "$4.50",
    tags: ["Classic", "Bestseller"],
    image: "/images/menu/iced-latte.svg"
  },
  {
    id: 12,
    name: "ES KOPI GULA AREN",
    description: "Indonesian palm sugar coffee served cold with a rich caramel-like sweetness",
    price: "$5.25",
    tags: ["Specialty", "International"],
    image: "/images/menu/es-kopi-gula-aren.svg"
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
                  unoptimized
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
