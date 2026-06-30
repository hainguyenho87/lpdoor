import fs from 'fs';
import path from 'path';

const publicImagesDir = path.join(process.cwd(), 'public', 'images');
const outputFilePath = path.join(process.cwd(), 'src', 'catalogData.json');

const categories = fs.readdirSync(publicImagesDir, { withFileTypes: true })
  .filter(dirent => dirent.isDirectory())
  .map(dirent => {
    const categoryName = dirent.name;
    const categoryPath = path.join(publicImagesDir, categoryName);
    const images = fs.readdirSync(categoryPath)
      .filter(file => file.endsWith('.jpg') || file.endsWith('.png') || file.endsWith('.jpeg'))
      .map(file => `/images/${categoryName}/${file}`);
    
    return {
      name: categoryName,
      images
    };
  });

fs.writeFileSync(outputFilePath, JSON.stringify(categories, null, 2));
console.log('Catalog data generated successfully!');
