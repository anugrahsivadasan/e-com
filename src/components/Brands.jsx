import React from 'react';

const Brand = () => {
  return (
  <div className="overflow-hidden bg-white py-6 mb-4 mt-4">
      <div className="flex animate-marquee gap-12  items-center w-max h-[0px]">
        {[
          { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', alt: 'Amazon' },
          { src: 'https://logos-world.net/wp-content/uploads/2022/12/Myntra-Logo.png', alt: 'Myntra' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNit-5k7lXLMpGsJt2iDIeB9PSNqxo0E9a9w&s', alt: 'Flipkart' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkzD9iBdEOivOry0YRMvDD5lHLFipaPcDRiQ&s', alt: 'Tata' },
          { src: 'https://www.shutterstock.com/image-vector/galati-romania-april-29-2023-600nw-2295394661.jpg', alt: 'Apple' },
          { src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg', alt: 'Samsung' },
          { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', alt: 'Amazon' },
          { src: 'https://logos-world.net/wp-content/uploads/2022/12/Myntra-Logo.png', alt: 'Myntra' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNit-5k7lXLMpGsJt2iDIeB9PSNqxo0E9a9w&s', alt: 'Flipkart' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkzD9iBdEOivOry0YRMvDD5lHLFipaPcDRiQ&s', alt: 'Tata' },
          { src: 'https://www.shutterstock.com/image-vector/galati-romania-april-29-2023-600nw-2295394661.jpg', alt: 'Apple' },
          { src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg', alt: 'Samsung' },
          { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', alt: 'Amazon' },
          { src: 'https://logos-world.net/wp-content/uploads/2022/12/Myntra-Logo.png', alt: 'Myntra' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNit-5k7lXLMpGsJt2iDIeB9PSNqxo0E9a9w&s', alt: 'Flipkart' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkzD9iBdEOivOry0YRMvDD5lHLFipaPcDRiQ&s', alt: 'Tata' },
          { src: 'https://www.shutterstock.com/image-vector/galati-romania-april-29-2023-600nw-2295394661.jpg', alt: 'Apple' },
          { src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg', alt: 'Samsung' },
          { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', alt: 'Amazon' },
          { src: 'https://logos-world.net/wp-content/uploads/2022/12/Myntra-Logo.png', alt: 'Myntra' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNit-5k7lXLMpGsJt2iDIeB9PSNqxo0E9a9w&s', alt: 'Flipkart' },
          { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkzD9iBdEOivOry0YRMvDD5lHLFipaPcDRiQ&s', alt: 'Tata' },
          { src: 'https://www.shutterstock.com/image-vector/galati-romania-april-29-2023-600nw-2295394661.jpg', alt: 'Apple' },
          { src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg', alt: 'Samsung' },
        ].map((brand, index) => (
          <div
            key={index}
            className="bg-white shadow-sm border border-gray-200 rounded p-3 flex items-center justify-center w-28 h-20"
          >
            <img src={brand.src} alt={brand.alt} className="h-12 object-contain" />
          </div>
        ))}
        {/* You can duplicate these logos for continuous scrolling */}
      </div>
    </div>
  );
};

export default Brand;
