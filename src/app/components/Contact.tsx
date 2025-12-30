import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Visit Our Clinic</h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Conveniently located in Whitefield, Bengaluru with easy access and parking
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="relative w-full" style={{ height: '400px' }}>
            <iframe
              src="https://www.google.com/maps?q=Whitefield+Main+Road+Bengaluru+Karnataka+560066&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            ></iframe>
          </div>
          
          <div className="p-6 sm:p-8 bg-blue-600 text-white">
            <div className="flex items-center justify-center gap-3">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
              <div className="text-center">
                <div className="font-bold text-base sm:text-lg">123 Whitefield Main Road</div>
                <div className="text-sm sm:text-base">Bengaluru, Karnataka 560066</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}