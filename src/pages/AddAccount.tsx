import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { db, handleFirestoreError, OperationType } from '../lib/db';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';

const RANKS = ['Warrior', 'Elite', 'Master', 'Grandmaster', 'Epic', 'Legend', 'Mythic', 'Mythical Glory', 'Mythical Immortal'];

export const AddAccount = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    accountLevel: '',
    rank: 'Epic',
    skins: '',
    heroes: '',
    price: '',
    description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error('You must be logged in to sell an account.');
      return;
    }
    
    setLoading(true);
    const path = 'listings';
    try {
      const docRef = doc(collection(db, path));
      await setDoc(docRef, {
        sellerId: user.uid,
        sellerName: user.displayName || 'Anonymous Seller',
        accountLevel: parseInt(formData.accountLevel) || 1,
        rank: formData.rank,
        skins: parseInt(formData.skins) || 0,
        heroes: parseInt(formData.heroes) || 0,
        price: parseInt(formData.price) || 0,
        description: formData.description,
        status: 'active',
        images: [], // Placeholder for images
        createdAt: serverTimestamp()
      });
      toast.success('Account listed successfully!');
      navigate('/dashboard');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="p-8 text-center text-slate-400">Please login to sell an account.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      <h1 className="text-3xl font-display font-black uppercase mb-8">Sell Your Account</h1>
      <form onSubmit={handleSubmit} className="space-y-6 glass p-6 rounded-3xl">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input 
            label="Account Level" 
            type="number" 
            min="1" 
            required
            value={formData.accountLevel}
            onChange={e => setFormData({...formData, accountLevel: e.target.value})}
            placeholder="e.g. 60"
          />
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5 uppercase tracking-wider text-[11px]">Rank</label>
            <select 
              className="flex h-11 w-full rounded-lg glass px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              value={formData.rank}
              onChange={e => setFormData({...formData, rank: e.target.value})}
            >
              {RANKS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input 
            label="Total Skins" 
            type="number" 
            min="0"
            required
            value={formData.skins}
            onChange={e => setFormData({...formData, skins: e.target.value})}
          />
          <Input 
            label="Total Heroes" 
            type="number" 
            min="0"
            required
            value={formData.heroes}
            onChange={e => setFormData({...formData, heroes: e.target.value})}
          />
        </div>

        <Input 
          label="Price (INR ₹)" 
          type="number" 
          min="0"
          required
          value={formData.price}
          onChange={e => setFormData({...formData, price: e.target.value})}
          placeholder="e.g. 1500"
        />

        <div>
           <label className="block text-sm font-medium text-slate-300 mb-1.5 uppercase tracking-wider text-[11px]">Description (Optional)</label>
           <textarea 
             className="flex w-full rounded-lg glass px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 min-h-[100px]"
             value={formData.description}
             onChange={e => setFormData({...formData, description: e.target.value})}
             placeholder="Include details about rare skins, emblems, win rate, etc."
           />
        </div>

        <Button type="submit" fullWidth size="lg" disabled={loading}>
          {loading ? 'Listing...' : 'List Account'}
        </Button>
      </form>
    </div>
  );
};
