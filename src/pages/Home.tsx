import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Music, Palette, UtensilsCrossed, Tent, Camera, Building2, CheckCircle, Users, Award, Clock } from 'lucide-react';
import SearchBar from '../components/SearchBar';

const categories = [
  { icon: Music, name: 'DJ', color: 'from-purple-500 to-pink-500', image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { icon: Palette, name: 'Makeup', color: 'from-pink-500 to-rose-500', image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { icon: UtensilsCrossed, name: 'Caterer', color: 'from-orange-500 to-amber-500', image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { icon: Tent, name: 'Tent', color: 'from-teal-500 to-cyan-500', image: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { icon: Camera, name: 'Photographer', color: 'from-blue-500 to-indigo-500', image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { icon: Building2, name: 'Venue', color: 'from-amber-500 to-yellow-500', image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

const features = [
  { icon: CheckCircle, title: 'Verified Vendors', description: 'All vendors are verified and reviewed by our team' },
  { icon: Users, title: '10,000+ Happy Couples', description: 'Join thousands of satisfied customers' },
  { icon: Award, title: 'Best Quality', description: 'Premium services at competitive prices' },
  { icon: Clock, title: '24/7 Support', description: 'Round the clock customer support' },
];

const testimonials = [
  {
    name: 'Priya & Rahul',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'ShadiConnect made our wedding planning so easy! Found the perfect photographer and caterer in no time.',
    rating: 5,
  },
  {
    name: 'Neha & Arjun',
    image: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'Amazing platform with great vendors. The DJ we booked was absolutely fantastic!',
    rating: 5,
  },
  {
    name: 'Anjali & Vikram',
    image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'Best decision to use ShadiConnect. All our vendors were professional and delivered excellent service.',
    rating: 5,
  },
];

export default function Home() {
  const navigate = useNavigate();

  const handleSearch = (query: string, category: string, city: string) => {
    navigate(`/vendors?q=${query}&category=${category}&city=${city}`);
  };

  return (
    <div className="min-h-screen">
      <section className="relative pt-24 pb-20 px-4 bg-gradient-to-br from-pink-50 via-white to-amber-50 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                Plan Your Dream Wedding
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Connect with the best wedding vendors in your city
            </p>
          </motion.div>

          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Browse by Category</h2>
            <p className="text-gray-600">Find the perfect vendors for your special day</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                onClick={() => navigate(`/vendors?category=${category.name}`)}
                className="cursor-pointer group"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-square">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-60 group-hover:opacity-70 transition-opacity`}></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <category.icon className="w-12 h-12 mb-3" />
                    <span className="font-semibold text-lg">{category.name}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-br from-pink-50 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Us</h2>
            <p className="text-gray-600">We make wedding planning easy and stress-free</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all text-center"
              >
                <div className="inline-flex p-4 bg-gradient-to-br from-pink-500 to-amber-500 rounded-2xl mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Happy Couples</h2>
            <p className="text-gray-600">Hear what our customers have to say</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800">{testimonial.name}</h3>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-amber-500">★</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-pink-500 to-amber-500">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Planning?</h2>
            <p className="text-white/90 text-lg mb-8">
              Join thousands of couples who found their perfect vendors on ShadiConnect
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/vendors')}
              className="px-8 py-4 bg-white text-pink-500 rounded-full font-semibold text-lg hover:shadow-2xl transition-all"
            >
              Browse Vendors Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
