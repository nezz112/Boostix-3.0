import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, collection, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/db';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { CheckCircle2, ShieldCheck, Copy } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';

export const Checkout = () => {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [orderProcessing, setOrderProcessing] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const upiId = import.meta.env.VITE_UPI_ID || 'boostix@upi';
  
  useEffect(() => {
    if (!id) return;
    const fetchListing = async () => {
      try {
        const docRef = doc(db, 'listings', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().status === 'active') {
          setListing({ id: docSnap.id, ...docSnap.data() });
        } else {
          toast.error('Listing not found or unavailable');
          navigate('/marketplace');
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `listings/${id}`);
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id, navigate]);

  const handleCreateOrder = async () => {
    if (!user) {
      toast.error('Please login to continue');
      navigate('/login');
      return;
    }
    
    setOrderProcessing(true);
    const path = 'orders';
    try {
      const orderRef = doc(collection(db, path));
      await setDoc(orderRef, {
        buyerId: user.uid,
        listingId: listing.id,
        price: listing.price,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      toast.success('Payment unverified. Order placed!');
      navigate('/dashboard');
    } catch (error) {
       handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setOrderProcessing(false);
    }
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    toast.success('UPI ID copied to clipboard');
  };

  if (loading) return <div className="p-12 text-center">Loading checkout...</div>;
  if (!listing) return null;

  const upiUrl = `upi://pay?pa=${upiId}&pn=BoostixGaming&am=${listing.price}&cu=INR`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="glass rounded-3xl overflow-hidden flex flex-col md:flex-row">
        {/* Order Summary */}
        <div className="p-8 md:w-1/2 border-b md:border-b-0 md:border-r border-white/10">
          <h2 className="font-display font-bold text-2xl uppercase tracking-wider mb-6 pb-4 border-b border-white/5">Order Summary</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Account Type</span>
              <span className="font-bold text-white">Level {listing.accountLevel}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Rank</span>
              <span className="font-bold text-neon-blue">{listing.rank}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Heroes / Skins</span>
              <span className="font-bold text-white">{listing.heroes} / {listing.skins}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Seller</span>
              <span className="font-bold text-white">{listing.sellerName || 'Verified Seller'}</span>
            </div>
            <div className="flex justify-between text-sm pt-4 border-t border-white/5">
              <span className="text-slate-400 uppercase tracking-widest text-xs">Total Amount</span>
              <span className="font-display font-bold text-2xl text-neon-purple glow-purple">₹{listing.price}</span>
            </div>
          </div>
          
          <div className="glass bg-green-500/10 border-green-500/20 rounded-xl p-4 flex gap-3 text-sm text-green-400 items-start">
            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
            <p>Your payment is held securely by Boostix Gaming until you receive your account details.</p>
          </div>
        </div>

        {/* Payment Section */}
        <div className="p-8 md:w-1/2 flex flex-col items-center justify-center text-center">
          <h3 className="font-display font-medium text-lg uppercase tracking-wide mb-6">Scan to Pay via UPI</h3>
          
          <div className="bg-white p-4 rounded-xl border-4 border-slate-800 mb-6">
            <QRCodeSVG value={upiUrl} size={180} />
          </div>
          
          <div className="flex items-center gap-2 mb-8 glass px-4 py-2 rounded-lg cursor-pointer hover:bg-white/5 transition-colors" onClick={copyUpiId}>
            <span className="font-mono text-slate-300">{upiId}</span>
            <Copy className="w-4 h-4 text-slate-400" />
          </div>

          <Button size="lg" fullWidth onClick={handleCreateOrder} disabled={orderProcessing} className="bg-green-500 hover:bg-green-400 text-black shadow-[0_0_20px_rgba(34,197,94,0.3)]">
            <CheckCircle2 className="w-5 h-5 mr-2" />
            {orderProcessing ? 'Processing...' : 'I Have Paid'}
          </Button>
          <p className="mt-4 text-xs text-slate-500">
            Click "I Have Paid" only after completing the transaction on your UPI app.
          </p>
        </div>
      </div>
    </div>
  );
};
