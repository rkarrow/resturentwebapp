import React, { useState, useEffect } from 'react';

const RestaurantManagement = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [showAddRestaurant, setShowAddRestaurant] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    cuisine: '',
    address: '',
    rating: '',
    description: '',
  });

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setRestaurants([
        { id: 1, name: 'Pizza Palace', cuisine: 'Italian', address: '123 Main St', rating: 4.5, description: 'Authentic Italian pizzas' },
        { id: 2, name: 'Sushi Haven', cuisine: 'Japanese', address: '456 Oak Ave', rating: 4.7, description: 'Fresh sushi daily' },
        { id: 3, name: 'Burger House', cuisine: 'American', address: '789 Pine Rd', rating: 4.3, description: 'Delicious burgers' },
      ]);
    } catch (error) {
      console.error('Failed to fetch restaurants:', error);
    }
  };

  const handleAddRestaurant = () => {
    setShowAddRestaurant(true);
    setEditingId(null);
    setFormData({ name: '', cuisine: '', address: '', rating: '', description: '' });
  };

  const handleEditRestaurant = (restaurant) => {
    setEditingId(restaurant.id);
    setFormData(restaurant);
    setShowAddRestaurant(true);
  };

  const handleDeleteRestaurant = (id) => {
    if (window.confirm('Are you sure you want to delete this restaurant?')) {
      setRestaurants(restaurants.filter(r => r.id !== id));
    }
  };

  const handleSaveRestaurant = () => {
    if (editingId) {
      setRestaurants(restaurants.map(r => r.id === editingId ? { ...r, ...formData } : r));
    } else {
      setRestaurants([...restaurants, { id: Date.now(), ...formData }]);
    }
    setShowAddRestaurant(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Restaurants Management</h2>
        <button 
          onClick={handleAddRestaurant}
          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-2 rounded-lg font-medium transition-all"
        >
          + Add Restaurant
        </button>
      </div>

      {showAddRestaurant && (
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <h3 className="text-xl font-bold text-gray-800">{editingId ? 'Edit Restaurant' : 'Add New Restaurant'}</h3>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Restaurant Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter restaurant name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Cuisine Type</label>
              <select
                value={formData.cuisine}
                onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              >
                <option value="">Select cuisine</option>
                <option value="Italian">Italian</option>
                <option value="Japanese">Japanese</option>
                <option value="American">American</option>
                <option value="Chinese">Chinese</option>
                <option value="Mexican">Mexican</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Rating</label>
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                placeholder="0-5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Enter address"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter restaurant description"
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowAddRestaurant(false)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg font-medium transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleSaveRestaurant}
              className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg font-medium transition-all"
            >
              Save Restaurant
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((restaurant) => (
          <div key={restaurant.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all">
            <div className="bg-gray-100 p-4 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-gray-800">{restaurant.name}</h3>
                <span className="text-yellow-500 font-bold">⭐ {restaurant.rating}</span>
              </div>
            </div>
            <div className="p-4 space-y-2">
              <p className="text-gray-600"><strong>Cuisine:</strong> {restaurant.cuisine}</p>
              <p className="text-gray-600"><strong>Address:</strong> {restaurant.address}</p>
              <p className="text-gray-600"><strong>Description:</strong> {restaurant.description}</p>
            </div>
            <div className="border-t border-gray-200 p-4 flex gap-2">
              <button 
                onClick={() => handleEditRestaurant(restaurant)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded font-medium transition-all"
              >
                ✏️ Edit
              </button>
              <button 
                onClick={() => handleDeleteRestaurant(restaurant.id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded font-medium transition-all"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantManagement;
