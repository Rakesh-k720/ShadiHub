import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  onSearch?: (query: string, category: string, city: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('query') as string;
    const category = formData.get('category') as string;
    const city = formData.get('city') as string;
    onSearch?.(query, category, city);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-2xl p-6 max-w-4xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          name="query"
          placeholder="Vendor Name"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <select
          name="category"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="">All Categories</option>
          <option value="DJ">DJ</option>
          <option value="Makeup">Makeup Artist</option>
          <option value="Caterer">Caterer</option>
          <option value="Tent">Tent House</option>
          <option value="Photographer">Photographer</option>
          <option value="Venue">Venue</option>
            <option value="Venue">Marriage Hall</option>
        </select>
        <input
          type="text"
          name="city"
          placeholder="City"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          Search
        </motion.button>
      </div>
    </motion.form>
  );
}
