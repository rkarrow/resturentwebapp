import React, { useState, useEffect } from 'react';

const DashboardStats = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    totalRestaurants: 0,
    activeOrders: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch payment stats
      const paymentResponse = await fetch('http://localhost:5001/api/payments/admin/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (paymentResponse.ok) {
        const paymentData = await paymentResponse.json();
        const paymentStats = paymentData.stats || {};
        
        // Fetch all payments to count active orders
        const ordersResponse = await fetch('http://localhost:5001/api/payments/admin/all?limit=1000', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        let activeOrders = 0;
        if (ordersResponse.ok) {
          const ordersData = await ordersResponse.json();
          activeOrders = ordersData.payments?.filter(p => 
            p.orderStatus && !['delivered', 'cancelled'].includes(p.orderStatus)
          ).length || 0;
        }

        setStats({
          totalOrders: paymentStats.totalOrders || 0,
          totalRevenue: `$${(paymentStats.totalRevenue || 0).toFixed(2)}`,
          totalUsers: 1289, // This would come from user API
          totalRestaurants: 42, // This would come from restaurant API
          activeOrders: activeOrders,
        });
      } else {
        // Fallback to default stats if API fails
        setStats({
          totalOrders: 0,
          totalRevenue: '$0.00',
          totalUsers: 0,
          totalRestaurants: 0,
          activeOrders: 0,
        });
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      // Fallback to default stats on error
      setStats({
        totalOrders: 0,
        totalRevenue: '$0.00',
        totalUsers: 0,
        totalRestaurants: 0,
        activeOrders: 0,
      });
    }
  };

  const statCards = [
    { id: 1, title: 'Total Orders', value: stats.totalOrders, icon: '📦', color: 'from-red-500 to-red-600', trend: '+12% from last month' },
    { id: 2, title: 'Total Revenue', value: stats.totalRevenue, icon: '💰', color: 'from-green-500 to-green-600', trend: '+8% from last month' },
    { id: 3, title: 'Active Users', value: stats.totalUsers, icon: '👥', color: 'from-blue-500 to-blue-600', trend: '+5% from last month' },
    { id: 4, title: 'Restaurants', value: stats.totalRestaurants, icon: '🏪', color: 'from-yellow-500 to-yellow-600', trend: '+2 new this month' },
    { id: 5, title: 'Active Orders', value: stats.activeOrders, icon: '⚡', color: 'from-orange-500 to-orange-600', trend: 'In progress' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => (
          <div key={card.id} className={`bg-gradient-to-br ${card.color} text-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all`}>
            <div className="flex justify-between items-start mb-4">
              <span className="text-4xl">{card.icon}</span>
            </div>
            <p className="text-sm text-gray-100 font-medium">{card.title}</p>
            <p className="text-3xl font-bold mt-2">{card.value}</p>
            <p className="text-xs text-gray-200 mt-2">{card.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg shadow-lg border border-yellow-400/20 p-6">
          <h3 className="text-lg font-bold text-yellow-400 mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {[
              { id: '001', status: 'pending' },
              { id: '002', status: 'completed' },
              { id: '003', status: 'processing' },
              { id: '004', status: 'completed' },
              { id: '005', status: 'pending' },
            ].map((order) => (
              <div key={order.id} className="flex justify-between items-center p-3 bg-gray-900 rounded-lg border border-yellow-400/10">
                <span className="font-medium text-gray-300">Order #{order.id}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  order.status === 'pending' ? 'bg-yellow-400 text-black' :
                  order.status === 'completed' ? 'bg-green-500 text-white' :
                  'bg-blue-500 text-white'
                }`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-lg border border-yellow-400/20 p-6">
          <h3 className="text-lg font-bold text-yellow-400 mb-4">Top Restaurants</h3>
          <div className="space-y-3">
            {[
              { name: 'Pizza Palace', rating: 4.5 },
              { name: 'Sushi Haven', rating: 4.7 },
              { name: 'Burger House', rating: 4.3 },
              { name: 'Thai Palace', rating: 4.6 },
              { name: 'Mexican Grill', rating: 4.4 },
            ].map((restaurant, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-gray-900 rounded-lg border border-yellow-400/10">
                <span className="font-medium text-gray-300">{restaurant.name}</span>
                <span className="text-yellow-400 font-bold">⭐ {restaurant.rating}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
