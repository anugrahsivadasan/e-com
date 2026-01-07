import React from 'react';

const Footer = () => {
  return (
  <footer className=" bg-gradient-to-r from-zinc-400 to-gray-500 text-white py-6">
  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
    
    {/* Column 1 */}
    <div>
      <h2 className="text-2xl font-bold mb-2">Exclusive Shop</h2>
      <p className="text-white text-sm">Your one-stop shop for everything you need.</p>
    </div>

    {/* Column 2 */}
    <div>
      <h3 className="font-semibold mb-2">Quick Links</h3>
      <ul className="space-y-1 text-white/80 text-sm">
        <li><a href="#" className="hover:text-white">Home</a></li>
        <li><a href="#" className="hover:text-white">Products</a></li>
        <li><a href="#" className="hover:text-white">Cart</a></li>
        <li><a href="#" className="hover:text-white">Contact</a></li>
      </ul>
    </div>

    {/* Column 3 */}
    <div>
      <h3 className="font-semibold mb-2">Contact Us</h3>
      <p className="text-white/80 text-sm">
        support@ecart.com<br />
        +91 98765 43210<br />
        Kochi, Kerala
      </p>
    </div>
  </div>

  <div className="border-t border-white/30 mt-6 pt-4 text-center text-white/70 text-sm">
    © {new Date().getFullYear()} E-Cart. All rights reserved.
  </div>
</footer>

  );
};

export default Footer;
