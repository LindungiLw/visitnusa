const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'culinary.json');
let data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// High-quality Indonesian landscape and city images from Unsplash
const landmarkImages = [
  "https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600&auto=format&fit=crop", // Borobudur
  "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600&auto=format&fit=crop", // Bali Gate
  "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?q=80&w=600&auto=format&fit=crop", // Bromo
  "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=600&auto=format&fit=crop", // Jakarta Skyline
  "https://images.unsplash.com/photo-1555850974-e81a3f5a894b?q=80&w=600&auto=format&fit=crop", // Bali Rice Terrace
  "https://images.unsplash.com/photo-1536152470836-b943b246224c?q=80&w=600&auto=format&fit=crop", // Nusa Penida
  "https://images.unsplash.com/photo-1584804364009-8088ebbaea78?q=80&w=600&auto=format&fit=crop", // Labuan Bajo
  "https://images.unsplash.com/photo-1596401057658-3e545647fdf5?q=80&w=600&auto=format&fit=crop", // Padar Island
  "https://images.unsplash.com/photo-1571867424488-4565932edb41?q=80&w=600&auto=format&fit=crop", // Mount Rinjani
  "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=600&auto=format&fit=crop"  // Lake Toba
];

data = data.map((item, index) => {
  return {
    ...item,
    landmark_image_url: landmarkImages[index % landmarkImages.length]
  };
});

fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
console.log('Successfully added landmark_image_url to all 38 provinces');
