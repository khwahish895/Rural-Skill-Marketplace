import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react';
import { Star, MapPin, ArrowUpRight } from 'lucide-react';

interface Artisan {
  id: string;
  name: string;
  skill: string;
  location: string;
  rating: number;
  image: string;
  bio: string;
}

const artisans: Artisan[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    skill: 'Master Potter',
    location: 'Rajasthan, India',
    rating: 4.9,
    image: 'https://picsum.photos/seed/artisan1/400/500',
    bio: 'Specializing in traditional blue pottery with a modern geometric twist.'
  },
  {
    id: '2',
    name: 'Elena Petrova',
    skill: 'Textile Weaver',
    location: 'Central Bulgaria',
    rating: 4.8,
    image: 'https://picsum.photos/seed/artisan2/400/500',
    bio: 'Preserving ancient Slavic weaving patterns using organic linen and silk.'
  },
  {
    id: '3',
    name: 'Kofi Mensah',
    skill: 'Wood Carver',
    location: 'Kumasi, Ghana',
    rating: 5.0,
    image: 'https://picsum.photos/seed/artisan3/400/500',
    bio: 'Creating intricate Adinkra-inspired furniture for contemporary spaces.'
  },
  {
    id: '4',
    name: 'Mei Lin',
    skill: 'Silk Painter',
    location: 'Suzhou, China',
    rating: 4.7,
    image: 'https://picsum.photos/seed/artisan4/400/500',
    bio: 'Fusing traditional ink wash techniques with futuristic landscape concepts.'
  }
];

function TiltCard({ artisan }: { artisan: Artisan }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-[450px] w-full rounded-2xl bg-white/5 border border-white/10 overflow-hidden group cursor-pointer"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={artisan.image} 
          alt={artisan.name}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent" />
      </div>

      <div 
        style={{ transform: "translateZ(80px)" }}
        className="absolute bottom-0 left-0 right-0 p-6 z-10"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 bg-copper/20 border border-copper/30 rounded text-[10px] uppercase tracking-widest text-copper font-bold">
            {artisan.skill}
          </span>
          <div className="flex items-center gap-1 text-yellow-500 text-xs">
            <Star size={12} fill="currentColor" />
            <span>{artisan.rating}</span>
          </div>
        </div>
        
        <h3 className="text-2xl font-display font-bold mb-1">{artisan.name}</h3>
        
        <div className="flex items-center gap-1 text-white/40 text-sm mb-4">
          <MapPin size={14} />
          <span>{artisan.location}</span>
        </div>

        <button className="w-full py-3 bg-white/10 hover:bg-copper text-white rounded-xl flex items-center justify-center gap-2 transition-all duration-300 group/btn">
          View Profile
          <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
        </button>
      </div>

      <div className="absolute inset-0 bg-copper/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}

export default function ArtisanProfiles() {
  const [selectedArtisan, setSelectedArtisan] = useState<Artisan | null>(null);

  return (
    <div className="py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Master <span className="glow-text">Artisans</span>
          </h2>
          <p className="text-white/60 max-w-xl">
            Meet the visionaries preserving heritage through innovation. 
            Each profile is a journey into the soul of craftsmanship.
          </p>
        </div>
        
        <div className="flex gap-4">
          <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-copper/50">
            <option>All Skills</option>
            <option>Pottery</option>
            <option>Weaving</option>
            <option>Woodwork</option>
          </select>
          <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-copper/50">
            <option>All Regions</option>
            <option>Asia</option>
            <option>Africa</option>
            <option>Europe</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {artisans.map((artisan) => (
          <div key={artisan.id} onClick={() => setSelectedArtisan(artisan)}>
            <TiltCard artisan={artisan} />
          </div>
        ))}
      </div>

      {/* Artisan Detail Modal */}
      <AnimatePresence>
        {selectedArtisan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-midnight/80 backdrop-blur-md"
            onClick={() => setSelectedArtisan(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-panel max-w-4xl w-full overflow-hidden flex flex-col md:flex-row h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedArtisan.image} 
                  alt={selectedArtisan.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight to-transparent md:bg-gradient-to-r" />
              </div>
              
              <div className="w-full md:w-1/2 p-12 overflow-y-auto">
                <button 
                  onClick={() => setSelectedArtisan(null)}
                  className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                >
                  <ArrowUpRight size={24} className="rotate-45" />
                </button>
                
                <span className="px-3 py-1 bg-copper/20 border border-copper/30 rounded text-xs uppercase tracking-widest text-copper font-bold mb-4 inline-block">
                  {selectedArtisan.skill}
                </span>
                
                <h2 className="text-5xl font-display font-bold mb-2">{selectedArtisan.name}</h2>
                
                <div className="flex items-center gap-2 text-white/40 mb-8">
                  <MapPin size={18} />
                  <span>{selectedArtisan.location}</span>
                  <span className="mx-2">•</span>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={16} fill="currentColor" />
                    <span>{selectedArtisan.rating}</span>
                  </div>
                </div>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Biography</h4>
                    <p className="text-white/80 leading-relaxed">{selectedArtisan.bio}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Featured Works</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="aspect-square rounded-lg bg-white/5 border border-white/10 overflow-hidden">
                          <img src={`https://picsum.photos/seed/work${i}${selectedArtisan.id}/200/200`} alt="Work" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                    <button className="btn-primary flex-grow">Order Custom Work</button>
                    <button className="px-6 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-all">Message</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
