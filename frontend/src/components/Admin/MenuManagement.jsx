import React, { useState, useEffect } from 'react';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [showAddItem, setShowAddItem] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    restaurantId: '',
  });

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setMenuItems([
        { id: 1, name: 'Margherita Pizza', description: 'Fresh tomatoes and mozzarella', price: 12.99, category: 'Pizza', restaurantId: 'Pizza Palace' },
        { id: 2, name: 'Pepperoni Pizza', description: 'Classic pepperoni', price: 13.99, category: 'Pizza', restaurantId: 'Pizza Palace' },
        { id: 3, name: 'California Roll', description: 'Crab, avocado, cucumber', price: 10.99, category: 'Sushi', restaurantId: 'Sushi Haven' },
        { id: 4, name: 'Spicy Tuna Roll', description: 'Tuna with spicy mayo', price: 11.99, category: 'Sushi', restaurantId: 'Sushi Haven' },
        { id: 5, name: 'Classic Burger', description: 'Beef patty, lettuce, tomato', price: 9.99, category: 'Burger', restaurantId: 'Burger House' },
      ]);
    } catch (error) {
      console.error('Failed to fetch menu items:', error);
    }
  };

  const handleAddItem = () => {
    setShowAddItem(true);
    setEditingId(null);
    setFormData({ name: '', description: '', price: '', category: '', restaurantId: '' });
  };

  const handleEditItem = (item) => {
    setEditingId(item.id);
    setFormData(item);
    setShowAddItem(true);
  };

  const handleDeleteItem = (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      setMenuItems(menuItems.filter(item => item.id !== id));
    }
  };

  const handleSaveItem = () => {
    if (editingId) {
      setMenuItems(menuItems.map(item => item.id === editingId ? { ...item, ...formData } : item));
    } else {
      setMenuItems([...menuItems, { id: Date.now(), ...formData }]);
    }
    setShowAddItem(false);
  };

  const categories = ['Pizza', 'Burger', 'Sushi', 'Pasta', 'Salad', 'Dessert', 'Beverage'];
  const restaurants = ['Pizza Palace', 'Sushi Haven', 'Burger House'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-800">Menu Items Management</h2>
        <button 
          onClick={handleAddItem}
          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-2 rounded-lg font-medium transition-all"
        >
          + Add Menu Item
        </button>
      </div>

      {showAddItem && (
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <h3 className="text-xl font-bold text-gray-800">{editingId ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Item Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter item name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter item description"
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Price ($)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              >
                <option value="">Select category</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Restaurant</label>
              <select
                value={formData.restaurantId}
                onChange={(e) => setFormData({ ...formData, restaurantId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              >
                <option value="">Select restaurant</option>
                {restaurants.map(rest => <option key={rest} value={rest}>{rest}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowAddItem(false)}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg font-medium transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleSaveItem}
              className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg font-medium transition-all"
            >
              Save Item
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-gray-700 font-bold">Item Name</th>
                <th className="px-6 py-4 text-left text-gray-700 font-bold">Description</th>
                <th className="px-6 py-4 text-left text-gray-700 font-bold">Price</th>
                <th className="px-6 py-4 text-left text-gray-700 font-bold">Category</th>
                <th className="px-6 py-4 text-left text-gray-700 font-bold">Restaurant</th>
                <th className="px-6 py-4 text-center text-gray-700 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item, index) => (
                <tr key={item.id} className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <td className="px-6 py-4 text-gray-800 font-medium">{item.name}</td>
                  <td className="px-6 py-4 text-gray-600">{item.description}</td>
                  <td className="px-6 py-4 text-gray-800 font-medium">${item.price.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">{item.category}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{item.restaurantId}</td>
                  <td className="px-6 py-4 text-center space-x-2 flex justify-center">
                    <button 
                      onClick={() => handleEditItem(item)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium transition-all"
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteItem(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-medium transition-all"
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

export default MenuManagement;
