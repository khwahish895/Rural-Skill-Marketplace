import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign, 
  Plus, 
  MoreHorizontal, 
  ArrowUpRight, 
  ArrowDownRight,
  Bell,
  Settings,
  Search
} from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Earnings', value: '$12,450', change: '+12.5%', icon: DollarSign, color: 'text-green-500' },
    { label: 'Total Orders', value: '156', change: '+8.2%', icon: ShoppingBag, color: 'text-blue-500' },
    { label: 'Active Customers', value: '84', change: '+5.4%', icon: Users, color: 'text-purple-500' },
    { label: 'Conversion Rate', value: '3.2%', change: '-1.2%', icon: TrendingUp, color: 'text-orange-500' },
  ];

  const recentOrders = [
    { id: 'ORD-001', product: 'Blue Pottery Vase', customer: 'Sarah Jenkins', status: 'Shipped', amount: '$145' },
    { id: 'ORD-002', product: 'Geometric Scarf', customer: 'Michael Chen', status: 'Processing', amount: '$85' },
    { id: 'ORD-003', product: 'Tribal Mask', customer: 'Emma Wilson', status: 'Delivered', amount: '$220' },
    { id: 'ORD-004', product: 'Landscape Scroll', customer: 'David Lee', status: 'Pending', amount: '$190' },
  ];

  return (
    <div className="py-8 space-y-8">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-display font-bold mb-1">Welcome back, <span className="glow-text">Aarav</span></h2>
          <p className="text-white/40 text-sm">Here's what's happening with your marketplace today.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input 
              type="text" 
              placeholder="Search dashboard..."
              className="w-64 pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-copper/50"
            />
          </div>
          <button className="p-2 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white transition-colors relative">
            <Bell size={20} />
            <div className="absolute top-2 right-2 w-2 h-2 bg-copper rounded-full border border-midnight" />
          </button>
          <button className="p-2 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white transition-colors">
            <Settings size={20} />
          </button>
          <button className="btn-primary flex items-center gap-2 py-2 px-4 text-sm">
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const isPositive = stat.change.startsWith('+');
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 group hover:border-copper/30 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                  <Icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                  {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</h3>
              <p className="text-3xl font-display font-bold">{stat.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 glass-panel overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-display font-bold text-xl">Recent Orders</h3>
            <button className="text-xs text-copper font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-white/40 uppercase tracking-widest border-b border-white/5">
                  <th className="px-6 py-4 font-bold">Order ID</th>
                  <th className="px-6 py-4 font-bold">Product</th>
                  <th className="px-6 py-4 font-bold">Customer</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold">Amount</th>
                  <th className="px-6 py-4 font-bold"></th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-white/60">{order.id}</td>
                    <td className="px-6 py-4 font-bold">{order.product}</td>
                    <td className="px-6 py-4 text-white/60">{order.customer}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-500' :
                        order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                        order.status === 'Processing' ? 'bg-orange-500/10 text-orange-500' :
                        'bg-white/10 text-white/40'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold">{order.amount}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1 hover:bg-white/10 rounded transition-colors"><MoreHorizontal size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analytics Chart Placeholder */}
        <div className="glass-panel p-6 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display font-bold text-xl">Earnings Analytics</h3>
            <select className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-[10px] uppercase font-bold tracking-widest focus:outline-none">
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
          
          <div className="flex-grow flex flex-col justify-end gap-2">
            <div className="flex items-end gap-2 h-48">
              {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.1, duration: 1, ease: "easeOut" }}
                  className="flex-grow bg-gradient-to-t from-copper/20 to-copper rounded-t-lg relative group"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-midnight text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    ${h * 10}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-white/40 uppercase font-bold tracking-widest pt-4">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-copper/10 border border-copper/20 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-copper flex items-center justify-center text-white shadow-[0_0_15px_rgba(217,119,6,0.3)]">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-xs font-bold">Goal Progress</p>
                <p className="text-[10px] text-white/40">You're 82% towards your monthly goal.</p>
              </div>
            </div>
            <div className="mt-3 w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '82%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-copper"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
