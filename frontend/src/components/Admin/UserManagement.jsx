import React, { useState, useEffect } from 'react';

const UserManagement = ({ user, setUser }) => {
  const [users, setUsers] = useState([]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
    status: 'active'
  });

  useEffect(() => {
    fetchUsers();
    if (user) {
      setProfileData({
        id: user.id,
        name: user.name || '',
        email: user.email || '',
        role: user.role || 'user',
        phone: user.phone || '',
        address: user.address || '',
        createdAt: user.createdAt || new Date().toISOString().split('T')[0]
      });
    }
  }, [user]);

  const fetchUsers = async () => {
    try {
      setUsers([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', joinDate: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'admin', status: 'active', joinDate: '2024-01-10' },
        { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'user', status: 'inactive', joinDate: '2024-01-05' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'user', status: 'active', joinDate: '2024-01-20' },
      ]);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const handleSaveProfile = async () => {
    setProfileError('');
    setProfileSuccess('');

    if (!profileData.name || !profileData.email) {
      setProfileError('Name and Email are required');
      return;
    }

    try {
      // Update user in localStorage
      const updatedUser = { ...user, ...profileData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setProfileSuccess('Profile updated successfully!');
      setShowEditProfile(false);

      // Hide success message after 3 seconds
      setTimeout(() => setProfileSuccess(''), 3000);
    } catch (error) {
      setProfileError('Failed to save profile');
      console.error('Save profile error:', error);
    }
  };

  const handleAddUser = () => {
    setShowAddUser(true);
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'user', status: 'active' });
  };

  const handleEditUser = (u) => {
    setEditingUser(u.id);
    setFormData(u);
    setShowAddUser(true);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const handleSaveUser = () => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser ? { ...u, ...formData } : u));
    } else {
      setUsers([...users, { id: Date.now(), ...formData, joinDate: new Date().toISOString().split('T')[0] }]);
    }
    setShowAddUser(false);
  };

  return (
    <div className="space-y-6">
      {/* Current User Profile Section */}
      {user && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-lg p-6 border border-blue-200">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-1">Your Profile</h2>
              <p className="text-gray-600">Current logged-in user details</p>
            </div>
            <button
              onClick={() => setShowEditProfile(!showEditProfile)}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg font-medium transition-all"
            >
              {showEditProfile ? '✕ Cancel' : '✏️ Edit Profile'}
            </button>
          </div>

          {profileSuccess && (
            <div className="bg-green-100 border border-green-400 rounded-lg p-3 text-green-700 mb-4">
              {profileSuccess}
            </div>
          )}

          {profileError && (
            <div className="bg-red-100 border border-red-400 rounded-lg p-3 text-red-700 mb-4">
              {profileError}
            </div>
          )}

          {!showEditProfile ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="text-gray-600 text-sm font-semibold mb-1">Name</p>
                <p className="text-gray-800 font-bold text-lg">{profileData?.name || 'N/A'}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="text-gray-600 text-sm font-semibold mb-1">Email</p>
                <p className="text-gray-800 font-bold text-lg">{profileData?.email || 'N/A'}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="text-gray-600 text-sm font-semibold mb-1">Role</p>
                <p className="text-gray-800 font-bold text-lg capitalize">
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded text-sm">
                    {profileData?.role || 'user'}
                  </span>
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="text-gray-600 text-sm font-semibold mb-1">Phone</p>
                <p className="text-gray-800 font-bold text-lg">{profileData?.phone || 'Not provided'}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm md:col-span-2">
                <p className="text-gray-600 text-sm font-semibold mb-1">Address</p>
                <p className="text-gray-800 font-bold">{profileData?.address || 'Not provided'}</p>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-6 space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  value={profileData?.name || ''}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={profileData?.email || ''}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={profileData?.phone || ''}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Address</label>
                <textarea
                  value={profileData?.address || ''}
                  onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  placeholder="Enter your address"
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setShowEditProfile(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg font-medium transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg font-medium transition-all"
                >
                  💾 Save Profile
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* All Users Management Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">All Users</h2>
          <button 
          onClick={handleAddUser}
          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-2 rounded-lg font-medium transition-all"
        >
          + Add New User
        </button>
      </div>

      {showAddUser && (
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <h3 className="text-xl font-bold text-gray-800">{editingUser ? 'Edit User' : 'Add New User'}</h3>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter user name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter email address"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowAddUser(false)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg font-medium transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleSaveUser}
              className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg font-medium transition-all"
            >
              Save User
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left font-semibold text-gray-700">Email</th>
              <th className="px-6 py-3 text-left font-semibold text-gray-700">Role</th>
              <th className="px-6 py-3 text-left font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left font-semibold text-gray-700">Join Date</th>
              <th className="px-6 py-3 text-left font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3 text-gray-800 font-medium">{user.name}</td>
                <td className="px-6 py-3 text-gray-600">{user.email}</td>
                <td className="px-6 py-3"><span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-xs font-semibold">{user.role}</span></td>
                <td className="px-6 py-3">
                  <span className={`px-3 py-1 rounded text-xs font-semibold ${
                    user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-3 text-gray-600">{user.joinDate}</td>
                <td className="px-6 py-3 flex gap-2">
                  <button 
                    onClick={() => handleEditUser(user)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium transition-all"
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteUser(user.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-medium transition-all"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
    </div>
  );
};

export default UserManagement;
