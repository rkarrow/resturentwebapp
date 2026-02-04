import React, { useState, useEffect } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import DashboardStats from './DashboardStats';
import UserManagement from './UserManagement';
import RestaurantManagement from './RestaurantManagement';
import MenuManagement from './MenuManagement';
import OrderManagement from './OrderManagement';

const AdminDashboard = ({ setActiveSection, user, setUser }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    console.log('✅ AdminDashboard component mounted successfully!');
    console.log('Active tab:', activeTab);
    // Visual confirmation - alert will show on mount
    console.log('🎉 Admin Dashboard is now visible!');
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardStats />;
      case 'users':
        return <UserManagement user={user} setUser={setUser} />;
      case 'restaurants':
        return <RestaurantManagement />;
      case 'menu':
        return <MenuManagement />;
      case 'orders':
        return <OrderManagement />;
      default:
        return <DashboardStats />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900">
      <AdminSidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
      />
      <div className="flex flex-col flex-1">
        <AdminHeader 
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          currentTab={activeTab}
          setActiveSection={setActiveSection}
        />
        <div className="flex-1 overflow-auto p-6 bg-gray-900">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
