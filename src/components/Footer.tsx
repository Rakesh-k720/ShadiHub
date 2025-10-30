import { Heart, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-pink-50 to-amber-50 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="w-8 h-8 text-pink-500" fill="#ec4899" />
              <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-amber-500 bg-clip-text text-transparent">
                ShadiConnect
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              Your trusted partner in creating unforgettable wedding moments. Connect with the best vendors for your special day.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-pink-500 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/vendors" className="text-gray-600 hover:text-pink-500 transition-colors text-sm">
                  Browse Vendors
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-gray-600 hover:text-pink-500 transition-colors text-sm">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-600 hover:text-pink-500 transition-colors text-sm">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-600 text-sm">
                <Phone className="w-4 h-4 text-pink-500" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-gray-600 text-sm">
                <Mail className="w-4 h-4 text-pink-500" />
                info@shadiconnect.shop
              </li>
              <li className="flex items-center gap-2 text-gray-600 text-sm">
                <MapPin className="w-4 h-4 text-pink-500" />
                Mumbai, India
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Newsletter</h3>
            <p className="text-gray-600 text-sm mb-3">
              Subscribe to get updates on latest vendors and offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg hover:shadow-lg transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            © 2025 ShadiConnect. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
