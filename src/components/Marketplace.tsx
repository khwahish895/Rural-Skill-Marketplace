import { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Box, Torus, PerspectiveCamera } from '@react-three/drei';
import { ShoppingCart, Heart, Filter, ChevronDown, Search } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  artisan: string;
  category: string;
  image: string;
  shape: 'sphere' | 'box' | 'torus';
  color: string;
}

const products: Product[] = [
  {
    id: 'p1',
    name: 'Nebula Blue Vase',
    price: 145,
    artisan: 'Aarav Sharma',
    category: 'Pottery',
    image: 'https://picsum.photos/seed/p1/400/400',
    shape: 'sphere',
    color: '#3B82F6'
  },
  {
    id: 'p2',
    name: 'Geometric Silk Scarf',
    price: 85,
    artisan: 'Elena Petrova',
    category: 'Textiles',
    image: 'https://picsum.photos/seed/p2/400/400',
    shape: 'box',
    color: '#EC4899'
  },
  {
    id: 'p3',
    name: 'Cyber-Tribal Mask',
    price: 220,
    artisan: 'Kofi Mensah',
    category: 'Woodwork',
    image: 'https://picsum.photos/seed/p3/400/400',
    shape: 'torus',
    color: '#D97706'
  },
  {
    id: 'p4',
    name: 'Neon Landscape Scroll',
    price: 190,
    artisan: 'Mei Lin',
    category: 'Art',
    image: 'https://picsum.photos/seed/p4/400/400',
    shape: 'sphere',
    color: '#10B981'
  }
];

function Product3DPreview({ shape, color }: { shape: string; color: string }) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      {shape === 'sphere' && (
        <Sphere args={[1.2, 32, 32]}>
          <MeshDistortMaterial color={color} speed={2} distort={0.3} />
        </Sphere>
      )}
      {shape === 'box' && (
        <Box args={[1.5, 1.5, 1.5]}>
          <MeshDistortMaterial color={color} speed={2} distort={0.2} />
        </Box>
      )}
      {shape === 'torus' && (
        <Torus args={[1, 0.4, 16, 100]}>
          <MeshDistortMaterial color={color} speed={2} distort={0.2} />
        </Torus>
      )}
    </Float>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass-panel overflow-hidden group flex flex-col h-full"
    >
      <div className="relative h-64 w-full bg-midnight/50 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 4]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <Suspense fallback={null}>
              <Product3DPreview shape={product.shape} color={product.color} />
            </Suspense>
          </Canvas>
        </div>
        
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-midnight/40 backdrop-blur-sm z-10 flex items-center justify-center gap-4"
            >
              <button className="w-12 h-12 bg-white text-midnight rounded-full flex items-center justify-center hover:bg-copper hover:text-white transition-colors">
                <ShoppingCart size={20} />
              </button>
              <button className="w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center hover:bg-red-500 transition-colors">
                <Heart size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-4 right-4 z-20">
          <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">
            ${product.price}
          </span>
        </div>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-copper font-bold uppercase tracking-widest">{product.category}</span>
          <span className="text-xs text-white/40">{product.artisan}</span>
        </div>
        <h3 className="text-xl font-display font-bold mb-4 group-hover:text-copper transition-colors">{product.name}</h3>
        
        <div className="mt-auto">
          <button className="w-full py-3 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/5 transition-all">
            Quick View
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Marketplace() {
  return (
    <div className="py-12">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
        <div className="w-full md:w-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Handmade <span className="glow-text">Treasures</span>
          </h2>
          <p className="text-white/60">Curated collection of unique masterpieces from across the globe.</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <div className="relative min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
            <input 
              type="text" 
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-copper/50"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-colors">
            <Filter size={16} />
            <span>Filter</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <button className="px-8 py-4 glass-panel hover:bg-white/10 transition-all text-sm font-bold uppercase tracking-widest">
          Load More Products
        </button>
      </div>
    </div>
  );
}
