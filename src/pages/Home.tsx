import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ShieldCheck, Zap, Trophy, ArrowRight } from 'lucide-react';

export const Home = () => {
  return (
    <div className="relative overflow-hidden w-full h-full flex flex-col gap-6">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black font-display uppercase tracking-tighter mb-6"
          >
            Dominate the <br />
            <span className="text-neon-blue text-glow-blue">Land of Dawn</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10"
          >
            The most trusted marketplace for premium Mobile Legends: Bang Bang accounts. 
            Buy, sell, and level up your gameplay instantly.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/marketplace">
              <Button size="lg" className="w-full sm:w-auto">
                Explore Marketplace <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/add-account">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sell Your Account
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl glass text-center">
              <ShieldCheck className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-black font-display mb-2 uppercase tracking-wide">100% Secure</h3>
              <p className="text-slate-400 text-sm">Every account is verified by our team. Transactions are protected using UPI integration.</p>
            </div>
            <div className="p-8 rounded-3xl glass text-center">
              <Zap className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-black font-display mb-2 uppercase tracking-wide">Instant Delivery</h3>
              <p className="text-slate-400 text-sm">Get account details immediately after verification. No waiting times.</p>
            </div>
            <div className="p-8 rounded-3xl glass text-center">
              <Trophy className="w-12 h-12 text-[#FFD700] mx-auto mb-4" />
              <h3 className="text-xl font-black font-display mb-2 uppercase tracking-wide">Premium Accounts</h3>
              <p className="text-slate-400 text-sm">Mythic Glory ranks, rare skins like Legend & Collector, high emblems.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
