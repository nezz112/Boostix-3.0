import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/db';
import { collection, query, where, getDocs, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { AccountCard } from '../components/AccountCard';
import { Button } from '../components/ui/Button';
import toast from 'react-hot-toast';

export const Dashboard = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      try {
        const listingsQ = query(collection(db, 'listings'), where('sellerId', '==', user.uid));
        const ordersQ = query(collection(db, 'orders'), where('buyerId', '==', user.uid));
        
        const [listingsSnap, ordersSnap] = await Promise.all([
          getDocs(listingsQ),
          getDocs(ordersQ)
        ]);
        
        setListings(listingsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
        setOrders(ordersSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleDeleteListing = async (id: string) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    try {
      await deleteDoc(doc(db, 'listings', id));
      setListings(prev => prev.filter(l => l.id !== id));
      toast.success('Listing deleted');
    } catch(err) {
      handleFirestoreError(err, OperationType.DELETE, `listings/${id}`);
    }
  }

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-display font-bold uppercase mb-8">Your Dashboard</h1>
      
      <div className="mb-12">
        <h2 className="text-xl font-display uppercase text-neon-blue text-glow-blue mb-4">My Account Listings</h2>
        {loading ? (
          <div className="animate-pulse flex h-32 glass rounded-3xl"></div>
        ) : listings.length === 0 ? (
          <p className="text-slate-500">You haven't listed any accounts yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map(listing => (
              <div key={listing.id} className="relative group">
                <AccountCard listing={listing} dashboardInfo={true} />
                <div className="absolute top-2 right-2 flex gap-2">
                  {listing.status === 'active' && (
                    <Button variant="danger" size="sm" onClick={() => handleDeleteListing(listing.id)}>Delete</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-display uppercase text-neon-purple text-glow-purple mb-4">My Purchase Orders</h2>
        {loading ? (
           <div className="animate-pulse flex h-32 glass rounded-3xl"></div>
        ) : orders.length === 0 ? (
          <p className="text-slate-500">No purchase history found.</p>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="glass p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="text-xs text-slate-500 font-mono mb-1">ID: {order.id}</div>
                  <div className="font-bold">Listing ID: {order.listingId}</div>
                  <div className="text-neon-purple font-mono">₹{order.price}</div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wide ${
                    order.status === 'verified' ? 'bg-green-500/20 text-green-400' :
                    order.status === 'rejected' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
