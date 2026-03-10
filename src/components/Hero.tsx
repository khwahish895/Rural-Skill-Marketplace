import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'motion/react';
import { Search, ArrowRight } from 'lucide-react';
import { Page } from '../App';

function FloatingTools() {
  return (
    <group>
      {/* Abstract representations of artisan tools */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-2, 1, 0]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <MeshDistortMaterial color="#D97706" speed={2} distort={0.4} />
        </mesh>
      </Float>
      
      <Float speed={3} rotationIntensity={2} floatIntensity={1.5}>
        <mesh position={[2, -1, 1]}>
          <octahedronGeometry args={[0.6]} />
          <MeshDistortMaterial color="#F59E0B" speed={3} distort={0.3} />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={3}>
        <Sphere args={[0.5, 32, 32]} position={[0, 2, -1]}>
          <MeshDistortMaterial color="#B45309" speed={1.5} distort={0.5} />
        </Sphere>
      </Float>
    </group>
  );
}

interface HeroProps {
  onNavigate: (page: Page) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="relative w-full h-[calc(100vh-120px)] flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <FloatingTools />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-6">
            Discover <span className="glow-text">Rural Skills</span> <br />
            & Handmade Creations
          </h1>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Connecting world-class rural artisans with global opportunities. 
            Experience the future of traditional craftsmanship.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col md:flex-row items-center gap-4 justify-center"
        >
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search for crafts, skills, or artisans..."
              className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-copper/50 transition-all backdrop-blur-md"
            />
          </div>
          <button 
            onClick={() => onNavigate('marketplace')}
            className="btn-primary flex items-center gap-2 group"
          >
            Explore Marketplace
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { label: 'Artisans', value: '1,200+' },
            { label: 'Products', value: '5,000+' },
            { label: 'Villages', value: '450+' },
            { label: 'Countries', value: '32+' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl font-display font-bold text-copper">{stat.value}</span>
              <span className="text-sm text-white/40 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
