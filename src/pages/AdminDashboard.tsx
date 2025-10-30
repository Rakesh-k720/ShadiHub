import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Store, MessageSquare, DollarSign } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { useNavigate } from 'react-router-dom';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  created_at: string;
}

interface Vendor {
  id: number;
  business_name: string;
  category: string;
  city: string;
  status: string;
  rating: number;
  total_bookings: number;
}

interface Booking {
  id: number;
  customer_name: string;
  vendor_name: string;
  service_date: string;
  status: string;
  amount: number;
}

interface DashboardStats {
  total_users: number;
  total_vendors: number;
  total_customers: number;
  total_revenue: number;
  total_bookings: number;
  average_booking_value: number;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'vendors' | 'users' | 'bookings'>('vendors');
  const [isLoading, setIsLoading] = useState(true);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    const parsed = JSON.parse(userData);
    if (parsed.role !== 'admin') {
      navigate('/login');
      return;
    }
    setUser(parsed);
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/admin/dashboard.php');
      const data = await response.json();
      
      if (data.success) {
        setStats(data.stats);
        setUsers(data.users);
        setVendors(data.vendors);
        setBookings(data.bookings);
      } else {
        console.error('Failed to fetch dashboard data:', data.message);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (id: number, status: string, type: 'user' | 'vendor') => {
    try {
      const formData = new FormData();
      formData.append('id', id.toString());
      formData.append('status', status);
      formData.append('type', type);
      formData.append('action', 'update_status');

      const response = await fetch('/api/admin/dashboard.php', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();
      
      if (data.success) {
        fetchDashboardData(); // Refresh data after status update
      } else {
        console.error('Failed to update status:', data.message);
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (!user || isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500"></div>
    </div>
  );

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
              Admin Dashboard
            </span>
          </h1>
          <p className="text-gray-600">Manage vendors, users, and platform activities</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard 
            title="Total Vendors" 
            value={stats?.total_vendors || 0} 
            icon={Store} 
            color="bg-gradient-to-br from-blue-500 to-cyan-500" 
            index={0} 
          />
          <StatsCard 
            title="Total Users" 
            value={stats?.total_users || 0} 
            icon={Users} 
            color="bg-gradient-to-br from-pink-500 to-rose-500" 
            index={1} 
          />
          <StatsCard 
            title="Total Revenue" 
            value={formatCurrency(stats?.total_revenue || 0)} 
            icon={DollarSign} 
            color="bg-gradient-to-br from-amber-500 to-orange-500" 
            index={2} 
          />
          <StatsCard 
            title="Total Bookings" 
            value={stats?.total_bookings || 0} 
            icon={MessageSquare} 
            color="bg-gradient-to-br from-purple-500 to-pink-500" 
            index={3} 
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('vendors')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'vendors'
                    ? 'text-pink-500 border-b-2 border-pink-500'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Vendor Management
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'users'
                    ? 'text-pink-500 border-b-2 border-pink-500'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                User Management
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'bookings'
                    ? 'text-pink-500 border-b-2 border-pink-500'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Bookings
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'vendors' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Vendors</h2>
                {vendors.map((vendor, index) => (
                  <motion.div
                    key={vendor.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{vendor.business_name}</h3>
                      <p className="text-sm text-gray-600">
                        {vendor.category} • {vendor.city}
                      </p>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                        <span>⭐ {vendor.rating.toFixed(1)}</span>
                        <span>📅 {vendor.total_bookings} bookings</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          vendor.status === 'approved'
                            ? 'bg-green-100 text-green-700'
                            : vendor.status === 'rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                      </span>

                      {vendor.status === 'pending' && (
                        <>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleStatusChange(vendor.id, 'approved', 'vendor')}
                            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                          >
                            Approve
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleStatusChange(vendor.id, 'rejected', 'vendor')}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                          >
                            Reject
                          </motion.button>
                        </>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Users</h2>
                {users.map((user, index) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{user.name}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Joined: {new Date(user.created_at).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          user.role === 'vendor'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          user.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>

                      {user.status === 'active' ? (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleStatusChange(user.id, 'blocked', 'user')}
                          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                          Block
                        </motion.button>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleStatusChange(user.id, 'active', 'user')}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        >
                          Unblock
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Bookings</h2>
                {bookings.map((booking, index) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-800">{booking.customer_name}</h3>
                        <span className="text-gray-400">→</span>
                        <h3 className="font-semibold text-gray-800">{booking.vendor_name}</h3>
                      </div>
                      <p className="text-sm text-gray-600">
                        Service Date: {new Date(booking.service_date).toLocaleDateString()}
                      </p>
                      <p className="text-sm font-medium text-gray-700 mt-1">
                        Amount: {formatCurrency(booking.amount)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          booking.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : booking.status === 'cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
