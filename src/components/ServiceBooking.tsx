import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hammer, Scissors, Palette, Wrench, Calendar, Clock, CheckCircle2, ArrowRight, User } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  icon: any;
  description: string;
  priceRange: string;
  workers: number;
}

const services: Service[] = [
  {
    id: 's1',
    title: 'Custom Carpentry',
    icon: Hammer,
    description: 'Bespoke furniture and structural woodwork tailored to your space.',
    priceRange: '$50 - $200 / hr',
    workers: 12
  },
  {
    id: 's2',
    title: 'Traditional Tailoring',
    icon: Scissors,
    description: 'Custom garments and textile repairs using heritage techniques.',
    priceRange: '$30 - $120 / garment',
    workers: 24
  },
  {
    id: 's3',
    title: 'Artistic Painting',
    icon: Palette,
    description: 'Murals, portraits, and decorative painting for interiors.',
    priceRange: '$100 - $500 / project',
    workers: 8
  },
  {
    id: 's4',
    title: 'Precision Repair',
    icon: Wrench,
    description: 'Expert restoration of vintage tools, electronics, and machinery.',
    priceRange: '$40 - $150 / hr',
    workers: 15
  }
];

export default function ServiceBooking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="py-12 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Book a <span className="glow-text">Service</span>
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Connect with skilled rural professionals for your next project. 
          Expertise delivered with precision and care.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center mb-16 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${
              step >= i ? 'bg-copper text-white shadow-[0_0_15px_rgba(217,119,6,0.4)]' : 'bg-white/5 text-white/20 border border-white/10'
            }`}>
              {step > i ? <CheckCircle2 size={20} /> : i}
            </div>
            {i < 4 && <div className={`w-12 h-0.5 rounded-full transition-all duration-500 ${step > i ? 'bg-copper' : 'bg-white/5'}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {services.map((service) => {
              const Icon = service.icon;
              const isSelected = selectedService === service.id;
              
              return (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`glass-panel p-8 cursor-pointer group transition-all duration-300 ${
                    isSelected ? 'border-copper bg-copper/5' : 'hover:border-white/20 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isSelected ? 'bg-copper text-white shadow-[0_0_20px_rgba(217,119,6,0.4)]' : 'bg-white/5 text-copper group-hover:bg-copper/10'
                    }`}>
                      <Icon size={28} />
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-white/40 block mb-1">Price Range</span>
                      <span className="text-sm font-bold text-copper">{service.priceRange}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold mb-2">{service.title}</h3>
                  <p className="text-white/60 text-sm mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <User size={14} />
                    <span>{service.workers} available professionals</span>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-panel p-12 text-center"
          >
            <div className="w-20 h-20 bg-copper/20 text-copper rounded-full flex items-center justify-center mx-auto mb-8">
              <Calendar size={40} />
            </div>
            <h3 className="text-3xl font-display font-bold mb-4">Select Date & Time</h3>
            <p className="text-white/60 mb-12">Choose a convenient slot for your consultation.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {['Mon, Mar 12', 'Tue, Mar 13', 'Wed, Mar 14', 'Thu, Mar 15'].map((date) => (
                <button key={date} className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-copper hover:bg-copper/5 transition-all">
                  <span className="text-sm font-bold block">{date}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-panel p-12"
          >
            <h3 className="text-3xl font-display font-bold mb-8 text-center">Confirm Details</h3>
            <div className="max-w-md mx-auto space-y-6">
              <div className="flex justify-between py-4 border-b border-white/5">
                <span className="text-white/40">Service</span>
                <span className="font-bold">Custom Carpentry</span>
              </div>
              <div className="flex justify-between py-4 border-b border-white/5">
                <span className="text-white/40">Artisan</span>
                <span className="font-bold">Kofi Mensah</span>
              </div>
              <div className="flex justify-between py-4 border-b border-white/5">
                <span className="text-white/40">Date</span>
                <span className="font-bold">Mar 12, 2026</span>
              </div>
              <div className="flex justify-between py-4 border-b border-white/5">
                <span className="text-white/40">Time</span>
                <span className="font-bold">10:00 AM</span>
              </div>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-12 text-center"
          >
            <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
              <CheckCircle2 size={48} />
            </div>
            <h3 className="text-4xl font-display font-bold mb-4">Booking Confirmed!</h3>
            <p className="text-white/60 mb-12">Your request has been sent to the artisan. They will contact you shortly.</p>
            <button 
              onClick={() => setStep(1)}
              className="btn-primary"
            >
              Back to Services
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {step < 4 && (
        <div className="mt-12 flex justify-between items-center">
          <button 
            onClick={prevStep}
            disabled={step === 1}
            className={`px-6 py-3 rounded-xl transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'hover:bg-white/5 text-white/60'}`}
          >
            Previous Step
          </button>
          <button 
            onClick={nextStep}
            disabled={step === 1 && !selectedService}
            className={`btn-primary flex items-center gap-2 ${step === 1 && !selectedService ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {step === 3 ? 'Confirm Booking' : 'Next Step'}
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
