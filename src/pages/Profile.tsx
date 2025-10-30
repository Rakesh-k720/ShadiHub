import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Star, MapPin, Phone, Mail, Edit, Camera } from 'lucide-react';

interface ProfileData {
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
  profile: {
    full_name?: string;
    business_name?: string;
    phone?: string;
    address?: string;
    city?: string;
    description?: string;
    profile_image?: string;
    cover_image?: string;
    rating?: number;
    total_reviews?: number;
    experience_years?: number;
    price_range?: string;
    business_category?: string;
  };
  activities?: Array<{
    id: number;
    activity_type: string;
    description: string;
    created_at: string;
  }>;
  reviews?: Array<{
    id: number;
    reviewer_name: string;
    rating: number;
    comment: string;
    created_at: string;
  }>;
  bookings?: Array<{
    id: number;
    business_name: string;
    service_date: string;
    status: string;
  }>;
}

export default function ProfilePage() {
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [editForm, setEditForm] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsed = JSON.parse(userData);
      setUser(parsed);
      fetchProfile(parsed.id);
    }
  }, []);

  useEffect(() => {
    if (isEditing && profileData) {
      // initialize edit form from profile data
      setEditForm({
        full_name: profileData.profile.full_name || '',
        business_name: profileData.profile.business_name || '',
        phone: profileData.profile.phone || '',
        address: profileData.profile.address || '',
        city: profileData.profile.city || '',
        description: profileData.profile.description || '',
        experience_years: profileData.profile.experience_years || '',
        price_range: profileData.profile.price_range || '',
        business_category: profileData.profile.business_category || ''
      });
    }
  }, [isEditing, profileData]);

  const fetchProfile = async (userId: number) => {
    try {
      const response = await fetch(`http://localhost/api/profile.php?user_id=${userId}`);
      const data = await response.json();
      if (data.success) {
        setProfileData(data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleProfileUpdate = async (formData: any) => {
    try {
      const response = await fetch('http://localhost/api/profile.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: user.id,
          role: user.role,
          ...formData
        }),
      });
      
      const data = await response.json();
      if (data.success) {
        fetchProfile(user.id);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!profileData) return null;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 bg-gradient-to-br from-pink-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto">
        {/* Cover Image */}
        <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
          <img
            src={profileData.profile.cover_image || 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <button 
            onClick={() => setIsEditing(true)}
            className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            <Edit className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Profile Header */}
        <div className="relative -mt-20 mb-8">
          <div className="bg-white rounded-2xl shadow-md p-6 ml-8">
            <div className="flex items-start">
              <div className="relative -ml-14 mr-6">
                <img
                  src={profileData.profile.profile_image || 'https://ui-avatars.com/api/?name=' + profileData.user.name}
                  alt="Profile"
                  className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
                />
                <button className="absolute bottom-0 right-0 p-1.5 bg-pink-500 rounded-full text-white hover:bg-pink-600">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                      {user.role === 'vendor' ? profileData.profile.business_name : profileData.profile.full_name}
                    </h1>
                    <p className="text-gray-600">
                      {user.role === 'vendor' ? profileData.profile.business_category : 'Customer'}
                    </p>
                  </div>
                  
                  {user.role === 'vendor' && (
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-amber-500">{profileData.profile.rating || 0}</p>
                        <p className="text-sm text-gray-600">Rating</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-pink-500">{profileData.profile.total_reviews || 0}</p>
                        <p className="text-sm text-gray-600">Reviews</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-4">
                  {profileData.profile.city && (
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{profileData.profile.city}</span>
                    </div>
                  )}
                  {profileData.profile.phone && (
                    <div className="flex items-center text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <span>{profileData.profile.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span>{profileData.user.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4">About</h2>
              <p className="text-gray-600">
                {profileData.profile.description || 'No description provided yet.'}
              </p>
            </motion.div>

            {/* Recent Activity */}
            {profileData.activities && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
                <div className="space-y-4">
                  {profileData.activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4">
                      <div className="p-2 bg-pink-100 rounded-full">
                        <Settings className="w-5 h-5 text-pink-500" />
                      </div>
                      <div>
                        <p className="text-gray-600">{activity.description}</p>
                        <p className="text-sm text-gray-400">
                          {new Date(activity.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Reviews Section for Vendors */}
            {user.role === 'vendor' && profileData.reviews && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Reviews</h2>
                <div className="space-y-4">
                  {profileData.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">{review.reviewer_name}</h3>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-amber-500 fill-current" />
                          <span className="ml-1 text-gray-600">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 mt-2">{review.comment}</p>
                      <p className="text-sm text-gray-400 mt-1">
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Bookings Section for Customers */}
            {user.role === 'customer' && profileData.bookings && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Bookings</h2>
                <div className="space-y-4">
                  {profileData.bookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                      <div>
                        <h3 className="font-semibold text-gray-800">{booking.business_name}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(booking.service_date).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium
                        ${booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                          booking.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                          booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {user.role === 'vendor' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4">Business Details</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className="font-semibold text-gray-800">
                      {profileData.profile.experience_years} Years
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Price Range</p>
                    <p className="font-semibold text-gray-800">
                      {profileData.profile.price_range}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Category</p>
                    <p className="font-semibold text-gray-800">
                      {profileData.profile.business_category}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsEditing(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Profile</h2>
              {editForm && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await handleProfileUpdate(editForm);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name / Business Name</label>
                    <input
                      type="text"
                      value={user?.role === 'vendor' ? editForm.business_name : editForm.full_name}
                      onChange={(e) => setEditForm({ ...editForm, [user?.role === 'vendor' ? 'business_name' : 'full_name']: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <input
                        type="text"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                      <input
                        type="text"
                        value={editForm.city}
                        onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea
                      rows={4}
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>

                  {user?.role === 'vendor' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Experience (years)</label>
                        <input
                          type="number"
                          value={editForm.experience_years}
                          onChange={(e) => setEditForm({ ...editForm, experience_years: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
                        <input
                          type="text"
                          value={editForm.price_range}
                          onChange={(e) => setEditForm({ ...editForm, price_range: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}