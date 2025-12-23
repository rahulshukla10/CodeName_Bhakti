import { useAuthStore } from '../stores/authStore';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <div>
          <label className="text-sm text-gray-600">Name</label>
          <p className="text-lg font-semibold">{user?.fullName || 'N/A'}</p>
        </div>
        <div>
          <label className="text-sm text-gray-600">Phone</label>
          <p className="text-lg">{user?.phoneNumber || 'N/A'}</p>
        </div>
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <p className="text-lg">{user?.email || 'N/A'}</p>
        </div>
        
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition mt-6"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

