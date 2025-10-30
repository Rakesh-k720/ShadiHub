import { motion } from 'framer-motion';
import { MapPin, Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

interface VendorCardProps {
  vendor: {
    id: number;
    name: string;
    category: string;
    city: string;
    rating: number;
    price: string;
    image: string;
  };
}

export default function VendorCard({ vendor }: VendorCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.15)' }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 relative group"
    >
      <Link to={`/vendor/${vendor.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={vendor.image}
            alt={vendor.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleFavorite}
              className={`p-2 rounded-full backdrop-blur-sm ${
                isFavorite ? 'bg-pink-500' : 'bg-white/80'
              } transition-colors`}
            >
              <Heart
                className={`w-5 h-5 ${isFavorite ? 'text-white' : 'text-gray-700'}`}
                fill={isFavorite ? 'currentColor' : 'none'}
              />
            </motion.button>
          </div>
          <div className="absolute bottom-3 left-3">
            <span className="px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
              {vendor.category}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-pink-500 transition-colors">
            {vendor.name}
          </h3>

          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <MapPin className="w-4 h-4 text-pink-500" />
            <span className="text-sm">{vendor.city}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-amber-500" fill="#f59e0b" />
              <span className="text-sm font-semibold text-gray-800">{vendor.rating}</span>
            </div>
            <div className="text-right">
              <span className="text-sm text-gray-500">Starting from</span>
              <p className="text-lg font-bold text-pink-500">{vendor.price}</p>
            </div>
          </div>

          <button className="mt-4 w-full py-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
            View Details
          </button>
        </div>
      </Link>
    </motion.div>
  );
}
