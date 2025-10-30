import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, MessageSquare, Star, X, Upload } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { useNavigate } from 'react-router-dom';

interface Item {
  id: number;
  name: string;
  description: string;
  price: string;
  image?: string;
  category?: string;
}

const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('image', file);

  try {
    const response = await fetch('http://localhost/api/upload.php', {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Upload response:', data); // Debug log
    
    if (data.success) {
      return data.image_url;
    } else {
      alert(data.message || 'Failed to upload image');
      throw new Error(data.message || 'Upload failed');
    }
  } catch (error) {
    console.error('Error uploading image:', error);
    alert('Failed to upload image. Please try again.');
    return '';
  }
};

export default function VendorDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`http://localhost/vendor-api/items.php?vendor_id=${user?.id}`);
        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error('Error fetching items:', error);
      }
    };

    if (user) {
      fetchItems();
    }
  }, [user]);
  const [profileData, setProfileData] = useState({
    name: 'My Vendor Business',
    category: 'DJ',
    city: 'Mumbai',
    price: '₹25,000',
    description: 'Professional services for your special day',
    services: ['Service 1', 'Service 2', 'Service 3'],
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    const parsed = JSON.parse(userData);
    if (parsed.role !== 'vendor') {
      navigate('/login');
      return;
    }
    setUser(parsed);
  }, [navigate]);

  // Items fetch करने का function
  const fetchItems = async () => {
    try {
      const response = await fetch(`http://localhost/api/items.php?vendor_id=${user?.id}`);
      const data = await response.json();
      if (data.items) {
        setItems(data.items);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // नया Item add करने का function
  interface ItemFormData {
    name: string;
    description: string;
    price: string;
    category?: string;
    image?: string;
  }

  const addItem = async (formData: ItemFormData) => {
    try {
      const response = await fetch('http://localhost/api/items.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          vendor_id: user?.id,
          ...formData
        }),
      });
      const data = await response.json();
      if (data.item_id) {
        fetchItems(); // रीफ्रेश items list
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Item delete करने का function
  const deleteItem = async (itemId: number) => {
    try {
      await fetch(`http://localhost/api/items.php?id=${itemId}&vendor_id=${user?.id}`, {
        method: 'DELETE',
      });
      fetchItems(); // रीफ्रेश items list
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const messages = [
    { id: 1, customer: 'Priya Sharma', message: 'Interested in booking for December 15th', date: '2 hours ago' },
    { id: 2, customer: 'Rahul Verma', message: 'What packages do you offer?', date: '5 hours ago' },
    { id: 3, customer: 'Anjali Patel', message: 'Available for pre-wedding shoot?', date: '1 day ago' },
  ];

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile updated successfully!');
    setShowProfileModal(false);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-gradient-to-br from-pink-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-pink-500 to-amber-500 bg-clip-text text-transparent">
              Vendor Dashboard
            </span>
          </h1>
          <p className="text-gray-600">Manage your business profile and enquiries</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard title="Profile Views" value="342" icon={Eye} color="bg-gradient-to-br from-blue-500 to-cyan-500" index={0} />
          <StatsCard title="Enquiries" value="28" icon={MessageSquare} color="bg-gradient-to-br from-pink-500 to-rose-500" index={1} />
          <StatsCard title="Rating" value="4.8" icon={Star} color="bg-gradient-to-br from-amber-500 to-orange-500" index={2} />
          <StatsCard title="Reviews" value="156" icon={MessageSquare} color="bg-gradient-to-br from-purple-500 to-pink-500" index={3} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-md p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Items & Services</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowItemModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => deleteItem(item.id)}
                      className="p-1 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                    <button 
                      onClick={() => {
                        // Edit functionality to be added
                      }}
                      className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Edit className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                <p className="text-pink-500 font-semibold">{item.price}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Business Profile</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowProfileModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg hover:shadow-lg transition-all"
              >
                <Edit className="w-4 h-4" />
                Edit
              </motion.button>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Business Name</p>
                <p className="text-gray-800 font-semibold">{profileData.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="text-gray-800 font-semibold">{profileData.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-gray-800 font-semibold">{profileData.city}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Starting Price</p>
                <p className="text-gray-800 font-semibold">{profileData.price}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="text-gray-800">{profileData.description}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Gallery</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowGalleryModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg hover:shadow-lg transition-all"
              >
                <Plus className="w-4 h-4" />
                Add Images
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="relative aspect-square rounded-lg overflow-hidden group">
                  <img
                    src={`https://images.pexels.com/photos/${1024993 + i}/pexels-photo-${1024993 + i}.jpeg?auto=compress&cs=tinysrgb&w=300`}
                    alt={`Gallery ${i}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Enquiries</h2>
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{msg.customer}</h3>
                  <p className="text-gray-600 text-sm">{msg.message}</p>
                  <p className="text-gray-400 text-xs mt-1">{msg.date}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  Reply
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showItemModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowItemModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Add New Item</h3>
                <button
                  onClick={() => setShowItemModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <form onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const form = e.target as HTMLFormElement;
                  const formData = new FormData(form);
                  
                  // Check if image was selected
                  const imageInput = form.querySelector('input[type="file"]') as HTMLInputElement;
                  let imageUrl = '';
                  
                  // Safely check for file input
                  if (imageInput && imageInput.files && imageInput.files.length > 0) {
                    const imageFile = imageInput.files[0];
                    console.log('Selected file:', imageFile); // Debug log
                    
                    // Validate file size (10MB limit)
                    if (imageFile.size > 10 * 1024 * 1024) {
                      alert('Image size must be less than 10MB');
                      return;
                    }
                    
                    // Validate file type
                    if (!['image/jpeg', 'image/png', 'image/gif'].includes(imageFile.type)) {
                      alert('Only JPG, PNG and GIF images are allowed');
                      return;
                    }
                    
                    imageUrl = await uploadImage(imageFile);
                    if (!imageUrl) {
                      return; // uploadImage will show error message
                    }
                  }
                  
                  const itemData = {
                    name: formData.get('name') as string,
                    description: formData.get('description') as string,
                    price: formData.get('price') as string,
                    category: formData.get('category') as string,
                    image: imageUrl,
                  };
                  
                  console.log('Submitting item data:', itemData); // Debug log
                  
                  await addItem(itemData);
                  setShowItemModal(false);
                  form.reset();
                  alert('Item added successfully!');
                } catch (error) {
                  console.error('Form submission error:', error);
                  alert('Failed to add item. Please try again.');
                }
              }} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Item Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  >
                    <option value="">Select Category</option>
                    <option value="Catering">Catering</option>
                    <option value="Decoration">Decoration</option>
                    <option value="Photography">Photography</option>
                    <option value="Venue">Venue</option>
                    <option value="Music">Music</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    required
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price
                  </label>
                  <input
                    type="text"
                    name="price"
                    required
                    placeholder="₹"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Item Image
                  </label>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                  <p className="mt-1 text-sm text-gray-500">Upload a clear image of your item (Max 10MB)</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Add Item
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {showProfileModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowProfileModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Edit Profile</h3>
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={profileData.category}
                      onChange={(e) => setProfileData({ ...profileData, category: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    >
                      <option>DJ</option>
                      <option>Makeup</option>
                      <option>Caterer</option>
                      <option>Tent</option>
                      <option>Photographer</option>
                      <option>Venue</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={profileData.city}
                      onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Starting Price
                  </label>
                  <input
                    type="text"
                    value={profileData.price}
                    onChange={(e) => setProfileData({ ...profileData, price: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    value={profileData.description}
                    onChange={(e) => setProfileData({ ...profileData, description: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Save Changes
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {showGalleryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowGalleryModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Upload Images</h3>
                <button
                  onClick={() => setShowGalleryModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-pink-500 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-400">PNG, JPG up to 10MB</p>
              </div>

              <button
                onClick={() => {
                  alert('Images uploaded successfully!');
                  setShowGalleryModal(false);
                }}
                className="w-full mt-6 py-3 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Upload
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
