import React from 'react';

const AdminSidebar = ({ activeTab, setActiveTab, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'restaurants', label: 'Restaurants', icon: '🏪' },
    { id: 'menu', label: 'Menu Items', icon: '🍽️' },
    { id: 'users', label: 'Users', icon: '👥' },
  ];

  return (
    <aside className={`${isOpen ? 'w-80' : 'w-16'} bg-gradient-to-b from-gray-900 to-black text-white transition-all duration-300 flex flex-col shadow-lg border-r border-yellow-400/20`}>
      <div className="p-5 border-b border-yellow-400/30">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🍕</span>
          {isOpen && <span className="text-xl font-bold text-yellow-400">RestroAdmin</span>}
        </div>
      </div>

      <nav className="flex-1 py-5 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`w-full px-5 py-4 flex items-center gap-3 transition-all border-l-4 ${
              activeTab === item.id
                ? 'bg-yellow-400 text-black border-yellow-400 font-semibold'
                : 'border-transparent text-gray-300 hover:bg-gray-800 hover:text-yellow-400'
            }`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="text-xl">{item.icon}</span>
            {isOpen && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="border-t border-yellow-400/30 p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-lg text-black font-bold">👨‍💼</div>
          {isOpen && (
            <div>
              <p className="text-sm font-bold text-yellow-400">Admin</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
