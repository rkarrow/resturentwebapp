import React, { useState, useEffect } from 'react';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5001/api/payments/admin/all', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }

      const data = await response.json();
      
      // Transform payment data to order format
      const transformedOrders = data.payments.map(payment => ({
        id: payment.orderId,
        customer: payment.customer?.name || 'Guest',
        email: payment.customer?.email || '',
        phone: payment.customer?.phone || '',
        restaurant: payment.items[0]?.restaurant || 'Multiple',
        items: payment.items.map(item => `${item.name} x${item.quantity}`).join(', '),
        total: payment.amount?.total || 0,
        subtotal: payment.amount?.subtotal || 0,
        tax: payment.amount?.tax || 0,
        delivery: payment.amount?.delivery || 0,
        status: payment.orderStatus || 'confirmed',
        paymentStatus: payment.paymentDetails?.status || 'pending',
        paymentMethod: payment.paymentDetails?.method || 'unknown',
        transactionId: payment.paymentDetails?.transactionId || '',
        date: new Date(payment.createdAt).toLocaleString(),
        deliveryAddress: `${payment.customer?.address || ''}, ${payment.customer?.city || ''} ${payment.customer?.postalCode || ''}`.trim(),
        specialInstructions: payment.deliveryInfo?.specialInstructions || '',
        estimatedDelivery: payment.deliveryInfo?.estimatedDelivery ? new Date(payment.deliveryInfo.estimatedDelivery).toLocaleString() : '',
        paymentData: payment // Keep full payment data for details
      }));

      setOrders(transformedOrders);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      // Fallback to empty array on error
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/payments/order-status/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ orderStatus: newStatus })
      });

      if (response.ok) {
        setOrders(orders.map(order => 
          order.id === orderId ? { ...order, status: newStatus } : order
        ));
      } else {
        alert('Failed to update order status');
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Error updating order status');
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      await handleStatusChange(orderId, 'cancelled');
    }
  };

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  const getStatusBgColor = (status) => {
    switch(status) {
      case 'delivered': return 'bg-green-500 text-white';
      case 'on-the-way': return 'bg-blue-500 text-white';
      case 'preparing': return 'bg-orange-500 text-white';
      case 'confirmed': return 'bg-yellow-400 text-black';
      case 'cancelled': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-yellow-400 text-xl">Loading orders...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-yellow-400">Orders Management</h2>
          <button
            onClick={fetchOrders}
            className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg font-medium transition-colors"
          >
            🔄 Refresh
          </button>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button 
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filterStatus === 'all' 
                ? 'bg-yellow-400 text-black' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-yellow-400/20'
            }`}
          >
            All Orders
          </button>
          <button 
            onClick={() => setFilterStatus('confirmed')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filterStatus === 'confirmed' 
                ? 'bg-yellow-400 text-black' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-yellow-400/20'
            }`}
          >
            Confirmed
          </button>
          <button 
            onClick={() => setFilterStatus('preparing')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filterStatus === 'preparing' 
                ? 'bg-orange-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-yellow-400/20'
            }`}
          >
            Preparing
          </button>
          <button 
            onClick={() => setFilterStatus('on-the-way')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filterStatus === 'on-the-way' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-yellow-400/20'
            }`}
          >
            On the Way
          </button>
          <button 
            onClick={() => setFilterStatus('delivered')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filterStatus === 'delivered' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-yellow-400/20'
            }`}
          >
            Delivered
          </button>
          <button 
            onClick={() => setFilterStatus('cancelled')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filterStatus === 'cancelled' 
                ? 'bg-red-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-yellow-400/20'
            }`}
          >
            Cancelled
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-12 bg-gray-800 rounded-lg border border-yellow-400/20">
          <p className="text-gray-400 text-xl">No orders found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-gray-800 rounded-lg shadow-lg border border-yellow-400/20 overflow-hidden hover:shadow-xl transition-all">
              <div className="bg-gray-900 p-4 border-b border-yellow-400/30 flex justify-between items-start">
                <h3 className="text-lg font-bold text-yellow-400">Order #{order.id}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBgColor(order.status)}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
              <div className="p-4 space-y-3">
                <div className="space-y-2 text-sm">
                  <p className="text-gray-300"><strong className="text-yellow-400">Customer:</strong> {order.customer}</p>
                  {order.email && <p className="text-gray-300"><strong className="text-yellow-400">Email:</strong> {order.email}</p>}
                  {order.phone && <p className="text-gray-300"><strong className="text-yellow-400">Phone:</strong> {order.phone}</p>}
                  <p className="text-gray-300"><strong className="text-yellow-400">Items:</strong> {order.items}</p>
                  <p className="text-gray-300"><strong className="text-yellow-400">Delivery:</strong> {order.deliveryAddress || 'N/A'}</p>
                  <p className="text-gray-300"><strong className="text-yellow-400">Payment:</strong> {order.paymentMethod} ({order.paymentStatus})</p>
                  {order.transactionId && <p className="text-gray-300"><strong className="text-yellow-400">TXN ID:</strong> {order.transactionId}</p>}
                  <p className="text-gray-300"><strong className="text-yellow-400">Date:</strong> {order.date}</p>
                  {order.estimatedDelivery && <p className="text-gray-300"><strong className="text-yellow-400">Est. Delivery:</strong> {order.estimatedDelivery}</p>}
                </div>
                <div className="bg-gray-900 p-3 rounded-lg border border-yellow-400/10">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Subtotal:</span>
                    <span>${order.subtotal?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Tax:</span>
                    <span>${order.tax?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 mb-2">
                    <span>Delivery:</span>
                    <span>${order.delivery?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="border-t border-yellow-400/20 pt-2 flex justify-between">
                    <span className="text-yellow-400 font-bold">Total</span>
                    <span className="text-2xl font-bold text-yellow-400">${order.total?.toFixed(2) || '0.00'}</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-yellow-400/20 p-4 space-y-2 bg-gray-900">
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800 border border-yellow-400/30 text-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="on-the-way">On the Way</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                {order.status !== 'delivered' && order.status !== 'cancelled' && (
                  <button 
                    onClick={() => handleCancelOrder(order.id)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-all"
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
