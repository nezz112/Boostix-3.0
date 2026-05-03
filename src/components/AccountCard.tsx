import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/Button';
import { Shield, Swords, Star } from 'lucide-react';

export const AccountCard: React.FC<{ listing: any, dashboardInfo?: boolean }> = ({ listing, dashboardInfo = false }) => {
  return (
    <div className="glass rounded-3xl overflow-hidden group hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:-translate-y-1 transition-all duration-300 flex flex-col relative h-full">
      {listing.status !== 'active' && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
          <span className="bg-red-500 text-white px-4 py-1 uppercase tracking-wider font-bold text-sm transform -rotate-12 rounded">
            {listing.status}
          </span>
        </div>
      )}
      <div className="h-40 bg-gradient-to-br from-blue-900/50 to-purple-900/50 flex items-center justify-center relative overflow-hidden">
        {/* Placeholder for real images */}
        <div className="absolute inset-0 opacity-20 bg-gradient-to-tr from-neon-blue to-neon-purple mix-blend-overlay"></div>
        <Swords className="w-16 h-16 text-slate-700" />
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-neon-blue text-xs uppercase tracking-wider font-semibold mb-1 flex items-center gap-1">
              <Star className="w-3 h-3" /> {listing.rank}
            </div>
            <h3 className="font-display font-bold text-lg">Level {listing.accountLevel} Account</h3>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">Price</div>
            <div className="font-display font-bold text-xl text-neon-purple glow-purple p-1">
              ₹{listing.price}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
          <div className="glass p-2 rounded-xl flex flex-col items-center justify-center">
            <span className="text-slate-400 text-[10px] uppercase tracking-wider">Heroes</span>
            <span className="font-mono font-bold">{listing.heroes}</span>
          </div>
          <div className="glass p-2 rounded-xl flex flex-col items-center justify-center">
            <span className="text-slate-400 text-[10px] uppercase tracking-wider">Skins</span>
            <span className="font-mono font-bold">{listing.skins}</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Shield className="w-3 h-3 text-green-400" /> Secure
          </div>
          {!dashboardInfo && listing.status === 'active' && (
            <Link to={`/checkout/${listing.id}`}>
              <Button size="sm">Buy Now</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
