import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/db';
import { collection, query, getDocs, doc, updateDoc, orderBy } from 'firebase/firestore';
import { Button } from '../components/ui/Button';
import toast from 'react-hot-toast';
import { Navigate } from 'react-router-dom';

export const Admin = () => {
  const { user, isAdmin } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const ordersQ = query(collection(db, 'orders'));
      const ordersSnap = await getDocs(ordersQ);
      const data = ordersSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      data.sort((a: any, b: any) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
      setOrders(data);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'admin/orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) fetchOrders();
  }, [isAdmin]);

  const verifyOrder = async (orderId: string, listingId: string) => {
    if (!confirm('Verify payment and mark listing as sold?')) return;
    
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: 'verified' });
      await updateDoc(doc(db, 'listings', listingId), { status: 'sold' });
      toast.success('Order verified and listing sold!');
      fetchOrders();
    } catch(err) {
      handleFirestoreError(err, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  const rejectOrder = async (orderId: string) => {
     if (!confirm('Reject this order?')) return;
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: 'rejected' });
      toast.success('Order rejected');
      fetchOrders();
    } catch(err) {
      handleFirestoreError(err, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <div className="p-12 text-center text-red-500">Access Denied</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-display font-bold uppercase mb-8 text-neon-purple text-glow-purple">Admin Control Panel</h1>
      
      <div className="glass rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-display uppercase tracking-wider">All Purchase Orders</h2>
        </div>
        
        {loading ? (
          <div className="p-8 text-center animate-pulse text-slate-500">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No orders found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Order ID / Date</th>
                  <th className="px-6 py-4">Buyer / Listing</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-mono text-xs">{order.id.slice(0, 8)}...</div>
                      <div className="text-slate-500 text-xs mt-1">
                        {order.createdAt?.toDate().toLocaleDateString() || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-slate-300">Buyer: <span className="font-mono">{order.buyerId.slice(0,8)}...</span></div>
                      <div className="text-xs text-slate-300">List: <span className="font-mono">{order.listingId.slice(0,8)}...</span></div>
                    </td>
                    <td className="px-6 py-4 font-mono text-neon-blue">
                      ₹{order.price}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 flex w-max rounded text-[10px] uppercase font-bold tracking-widest ${
                        order.status === 'verified' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                        order.status === 'rejected' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                        'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {order.status === 'pending' && (
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="ghost" onClick={() => rejectOrder(order.id)} className="text-red-400 hover:text-red-300 hover:bg-red-500/10">Reject</Button>
                          <Button size="sm" onClick={() => verifyOrder(order.id, order.listingId)} className="bg-green-500 hover:bg-green-400 text-black">Verify</Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
