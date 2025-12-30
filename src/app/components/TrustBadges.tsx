import { Shield, Award, Users, Clock } from 'lucide-react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { useEffect } from 'react';

const badges = [
  { icon: Shield, title: 'ISO 9001:2015', subtitle: 'Quality Certified' },
  { icon: Award, title: 'NABH Accredited', subtitle: 'Healthcare Standards' },
  { icon: Users, title: '50,000+ Patients', subtitle: 'Treated Successfully' },
  { icon: Clock, title: '24/7 Emergency', subtitle: 'Always Available' },
];

export function TrustBadges() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <motion.div 
                key={badge.title} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="text-center"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-lg mb-4"
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" />
                </motion.div>
                <div className="font-semibold text-gray-900 text-sm sm:text-base">{badge.title}</div>
                <div className="text-xs sm:text-sm text-gray-600 mt-1">{badge.subtitle}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}