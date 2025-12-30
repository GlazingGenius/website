import { Calendar, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { motion, useScroll, useTransform } from 'motion/react';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[500px] sm:h-[600px] lg:h-[650px] flex items-center overflow-hidden">
      {/* Full Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1764727291644-5dcb0b1a0375?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMHJlY2VwdGlvbiUyMHdhaXRpbmclMjBhcmVhfGVufDF8fHx8MTc2NzAzMTc5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Modern clinic reception"
          className="w-full h-full object-cover scale-110"
        />
        {/* Lighter Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-blue-900/40"></div>
      </motion.div>

      {/* Floating Medical Icons Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 right-32 w-24 h-24 bg-cyan-300/10 rounded-full backdrop-blur-sm"
        />
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-1/4 w-12 h-12 bg-blue-400/10 rounded-full backdrop-blur-sm"
        />
      </div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          
          {/* Main Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4"
          >
            <span className="text-white">Excellence in</span>
            <br />
            <span className="text-cyan-300">Healthcare</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl mb-6 font-semibold" 
            style={{ color: '#FFFFFF', textShadow: '0 2px 10px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.7)' }}
          >
            Comprehensive medical services with state-of-the-art facilities and compassionate care for you and your family.
          </motion.p>

          {/* Location Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/15 backdrop-blur-md border border-white/20 rounded-xl p-5 mb-6 inline-block"
          >
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-cyan-300 flex-shrink-0 mt-1" />
              <div>
                <div className="text-white font-bold mb-1 text-sm sm:text-base">123 Whitefield Main Road, Bengaluru, Karnataka 560066</div>
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Mon-Sat: 8AM-8PM | Sun: 9AM-5PM</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              onClick={() => scrollToSection('appointment')}
              size="lg"
              className="bg-white text-blue-700 hover:bg-blue-50 h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg font-bold shadow-xl hover:scale-105 transition-transform"
            >
              <Calendar className="mr-2 w-5 h-5" />
              Book Appointment
            </Button>
            <Button
              onClick={() => window.location.href = 'tel:+1234567890'}
              size="lg"
              className="bg-blue-600 text-white hover:bg-blue-700 h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg font-bold border-2 border-blue-400 hover:scale-105 transition-transform"
            >
              <Phone className="mr-2 w-5 h-5" />
              1234567890
            </Button>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}