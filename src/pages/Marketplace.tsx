import React, { useEffect, useState, useMemo } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/db';
import { AccountCard } from '../components/AccountCard';
import { Input } from '../components/ui/Input';
import { Search } from 'lucide-react';

const RANKS = ['All', 'Warrior', 'Elite', 'Master', 'Grandmaster', 'Epic', 'Legend', 'Mythic', 'Mythical Glory', 'Mythical Immortal'];

export const Marketplace = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [rankFilter, setRankFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const q = query(
          collection(db, 'listings'), 
          where('status', '==', 'active')
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        data.sort((a: any, b: any) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
        setListings(data);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'listings');
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  const filteredListings = useMemo(() => {
    return listings.filter(listing => {
      const matchSearch = listing.description?.toLowerCase().includes(search.toLowerCase()) || 
                          listing.accountLevel.toString().includes(search);
      const matchRank = rankFilter === 'All' || listing.rank === rankFilter;
      const matchPrice = maxPrice === '' || listing.price <= maxPrice;
      return matchSearch && matchRank && matchPrice;
    });
  }, [listings, search, rankFilter, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto w-full py-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-4">
          Marketplace
        </h1>
        <p className="text-slate-400">Discover premium MLBB accounts.</p>
      </div>

      <div className="glass p-6 rounded-3xl mb-10">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="w-full md:w-1/3 relative">
             <Search className="absolute left-3 top-9 text-slate-500 w-4 h-4" />
             <Input 
               label="Search" 
               placeholder="Search level or description..." 
               className="pl-10"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
          </div>
          <div className="w-full md:w-1/3">
             <label className="block text-sm font-medium text-slate-300 mb-1.5 uppercase tracking-wider text-[11px]">Rank Filter</label>
             <select 
               className="flex h-11 w-full rounded-lg glass px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
               value={rankFilter}
               onChange={(e) => setRankFilter(e.target.value)}
             >
               {RANKS.map(r => <option key={r} value={r}>{r}</option>)}
             </select>
          </div>
          <div className="w-full md:w-1/3">
             <Input 
               label="Max Price (₹)" 
               type="number" 
               placeholder="Any price"
               value={maxPrice}
               onChange={(e) => setMaxPrice(e.target.value === '' ? '' : parseInt(e.target.value))}
             />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[...Array(6)].map((_, i) => (
             <div key={i} className="glass h-80 rounded-3xl"></div>
          ))}
        </div>
      ) : filteredListings.length === 0 ? (
        <div className="text-center text-slate-500 py-20 glass rounded-3xl">
          No accounts found matching your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map(listing => (
            <AccountCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
};
