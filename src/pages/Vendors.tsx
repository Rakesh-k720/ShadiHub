import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import VendorCard from '../components/VendorCard';
import vendorsData from '../data/vendors.json';

export default function Vendors() {
  const [searchParams] = useSearchParams();
  const [filteredVendors, setFilteredVendors] = useState(vendorsData);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  useEffect(() => {
    const category = searchParams.get('category') || '';
    const city = searchParams.get('city') || '';
    const query = searchParams.get('q') || '';

    setSelectedCategory(category);
    setSelectedCity(city);

    let filtered = vendorsData;

    if (category) {
      filtered = filtered.filter(v => v.category === category);
    }

    if (city) {
      filtered = filtered.filter(v => v.city.toLowerCase().includes(city.toLowerCase()));
    }

    if (query) {
      filtered = filtered.filter(v =>
        v.name.toLowerCase().includes(query.toLowerCase()) ||
        v.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredVendors(filtered);
  }, [searchParams]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    let filtered = vendorsData;

    if (category) {
      filtered = filtered.filter(v => v.category === category);
    }

    if (selectedCity) {
      filtered = filtered.filter(v => v.city === selectedCity);
    }

    setFilteredVendors(filtered);
  };

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
    let filtered = vendorsData;

    if (selectedCategory) {
      filtered = filtered.filter(v => v.category === selectedCategory);
    }

    if (city) {
      filtered = filtered.filter(v => v.city === city);
    }

    setFilteredVendors(filtered);
  };

  const categories = ['DJ', 'Makeup', 'Caterer', 'Tent', 'Photographer', 'Venue'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Jaipur', 'Pune'];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-gradient-to-br from-pink-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 to-amber-500 bg-clip-text text-transparent">
              Find Your Perfect Vendors
            </span>
          </h1>
          <p className="text-gray-600 text-lg">Browse through our verified and trusted wedding vendors</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Filters</h3>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === ''}
                      onChange={() => handleCategoryChange('')}
                      className="text-pink-500 focus:ring-pink-500"
                    />
                    <span className="text-gray-700">All Categories</span>
                  </label>
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => handleCategoryChange(category)}
                        className="text-pink-500 focus:ring-pink-500"
                      />
                      <span className="text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">City</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="city"
                      checked={selectedCity === ''}
                      onChange={() => handleCityChange('')}
                      className="text-pink-500 focus:ring-pink-500"
                    />
                    <span className="text-gray-700">All Cities</span>
                  </label>
                  {cities.map(city => (
                    <label key={city} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="city"
                        checked={selectedCity === city}
                        onChange={() => handleCityChange(city)}
                        className="text-pink-500 focus:ring-pink-500"
                      />
                      <span className="text-gray-700">{city}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6"
            >
              <p className="text-gray-600">
                Showing <span className="font-semibold text-gray-800">{filteredVendors.length}</span> vendors
              </p>
            </motion.div>

            {filteredVendors.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <p className="text-gray-600 text-lg">No vendors found. Try adjusting your filters.</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredVendors.map((vendor) => (
                  <VendorCard key={vendor.id} vendor={vendor} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
