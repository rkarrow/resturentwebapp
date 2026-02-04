import React from 'react';

const AdminHeader = ({ onMenuToggle, currentTab, setActiveSection }) => {
  const tabNames = {
    dashboard: 'Dashboard',
    orders: 'Orders Management',
    restaurants: 'Restaurants Management',
    menu: 'Menu Management',
    users: 'Users Management',
  };

  return (
    <header className="bg-gray-900 shadow-md border-b border-yellow-400/30 sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuToggle}
            className="text-2xl hover:bg-gray-800 text-yellow-400 p-2 rounded transition-colors"
          >
            ☰
          </button>
          <h1 className="text-2xl font-bold text-yellow-400">{tabNames[currentTab] || 'Dashboard'}</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-gray-800 border border-yellow-400/20 rounded-lg px-4 py-2">
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent outline-none text-gray-300 placeholder-gray-500"
            />
            <span className="text-yellow-400">🔍</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-800 text-yellow-400 rounded-lg transition-colors">
              🔔
              <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
            </button>
            <button className="p-2 hover:bg-gray-800 text-yellow-400 rounded-lg transition-colors">⚙️</button>
            {setActiveSection && (
              <button 
                onClick={() => setActiveSection('home')}
                className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg text-sm font-medium transition-colors"
                title="Back to Home"
              >
                🏠 Home
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
