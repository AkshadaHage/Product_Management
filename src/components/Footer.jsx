import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'Dashboard', path: '/' },
      { name: 'Search', path: '/search' },
      { name: 'Categories', path: '/categories' },
      { name: 'Add Products', path: '/add' },
    ],

    social: [
      { name: 'Facebook', icon: Facebook, url: 'https://www.facebook.com/' },
      { name: 'Twitter', icon: Twitter, url: 'https://x.com/' },
      { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/' },
      { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/' },
    ],
  };

  return (
    <footer className="bg-black mt-20 border-t border-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Logo & Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                ProductHub
              </span>
            </Link>
            <p className="text-gray-400 text-sm">
              Your one-stop destination for premium products and a seamless Product Listing experience.
            </p>
            <div className="space-y-2 text-gray-400 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-500" />
                <span>support@producthub.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-500" />
                <span>123 Commerce St, City</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-blue-500 text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Categories</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-blue-500 transition-colors">Electronics</li>
              <li className="hover:text-blue-500 transition-colors">Jewelery</li>
              <li className="hover:text-blue-500 transition-colors">Men's Clothing</li>
              <li className="hover:text-blue-500 transition-colors">Women's Clothing</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Newsletter</h3>
            <p className="text-gray-400 text-sm">
              Subscribe to get special offers and updates.
            </p>
            <form className="flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm text-white placeholder-gray-400"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {currentYear} ProductHub. All rights reserved.
          </p>

          <div className="flex space-x-4">
            {footerLinks.social.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white transition-colors"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
