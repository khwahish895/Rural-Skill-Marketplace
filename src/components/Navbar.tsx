import { motion } from 'motion/react';
import { LayoutDashboard, ShoppingBag, Users, MessageSquare, Wrench, Home } from 'lucide-react';
import { Page } from '../App';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const navItems: { id: Page; label: string; icon: any }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'artisans', label: 'Artisans', icon: Users },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'messaging', label: 'Messages', icon: MessageSquare },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 glass-panel flex items-center gap-2">
      <div className="flex items-center gap-8 mr-8">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-8 h-8 bg-copper rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(217,119,6,0.4)]">
            <span className="font-display font-bold text-white text-lg">R</span>
          </div>
          <span className="font-display font-bold tracking-tight hidden md:block">RURAL SKILL</span>
        </motion.div>
      </div>

      <div className="flex items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-300 group ${
                isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-copper/20 border border-copper/30 rounded-lg"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon size={18} className={isActive ? 'text-copper' : ''} />
              <span className="text-sm font-medium hidden lg:block">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
