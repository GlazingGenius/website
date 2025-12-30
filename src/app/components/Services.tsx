import { Stethoscope, Heart, Baby, Activity, Microscope, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description: 'Comprehensive primary healthcare for all age groups with experienced physicians.',
  },
  {
    icon: Heart,
    title: 'Cardiology',
    description: 'Advanced cardiac care with ECG, echocardiography, and expert consultations.',
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description: 'Specialized healthcare for children including vaccinations and growth monitoring.',
  },
  {
    icon: Activity,
    title: 'Physiotherapy',
    description: 'Professional rehabilitation services for injury recovery and pain management.',
  },
  {
    icon: Microscope,
    title: 'Diagnostics',
    description: 'Complete laboratory and imaging services with accurate, timely results.',
  },
  {
    icon: Users,
    title: 'Family Care',
    description: 'Comprehensive health packages and preventive care for entire families.',
  },
];

export function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Medical Services</h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Comprehensive healthcare solutions delivered by experienced medical professionals
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 hover:shadow-xl transition-shadow cursor-pointer relative overflow-hidden group"
              >
                {/* Animated background gradient on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 -z-10"
                />
                
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors"
                >
                  <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </motion.div>
                
                {/* Pulsing dot indicator */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-4 right-4 w-2 h-2 bg-blue-600 rounded-full"
                />
                
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}