const fs = require('fs');
const path = require('path');

const menuItems = [
  { name: 'iced-americano', color: '#8B4513', textColor: '#FFFFFF' },
  { name: 'iced-cappucino', color: '#A0522D', textColor: '#FFFFFF' },
  { name: 'es-kopi-pandan', color: '#006400', textColor: '#FFFFFF' },
  { name: 'iced-hazelnut-latte', color: '#CD853F', textColor: '#000000' },
  { name: 'iced-caramel-latte', color: '#D2691E', textColor: '#000000' },
  { name: 'cream-cheese', color: '#F5F5DC', textColor: '#000000' },
  { name: 'caramel-machiato', color: '#B8860B', textColor: '#000000' },
  { name: 'koka-iced-coffee', color: '#8B4513', textColor: '#FFFFFF' },
  { name: 'iced-latte', color: '#D2B48C', textColor: '#000000' },
  { name: 'es-kopi-gula-aren', color: '#8B4513', textColor: '#FFFFFF' }
];

const svgTemplate = (name, color, textColor) => `<svg width="300" height="300" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="300" height="300" fill="#F5F5DC"/>
<circle cx="150" cy="150" r="100" fill="${color}"/>
<path d="M100 100 L200 100 L180 220 L120 220 Z" fill="#8B4513"/>
<path d="M110 80 L190 80 L200 100 L100 100 Z" fill="#A0522D"/>
<path d="M120 120 L180 120 L170 200 L130 200 Z" fill="#F5F5DC"/>
<text x="150" y="160" font-family="Arial" font-size="14" fill="${textColor}" text-anchor="middle">${name.toUpperCase().replace(/-/g, ' ')}</text>
</svg>`;

const outputDir = path.join(__dirname);

menuItems.forEach(item => {
  const svgContent = svgTemplate(item.name, item.color, item.textColor);
  const outputPath = path.join(outputDir, `${item.name}.jpg`);
  
  fs.writeFileSync(outputPath, svgContent);
  console.log(`Created ${outputPath}`);
});

console.log('All images generated successfully!');