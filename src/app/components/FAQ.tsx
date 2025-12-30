import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { motion } from 'motion/react';

const faqs = [
  {
    question: 'What are your clinic hours?',
    answer: 'We are open Monday to Friday from 8:00 AM to 8:00 PM, and weekends from 9:00 AM to 5:00 PM. Emergency services are available 24/7.',
  },
  {
    question: 'Do you accept health insurance?',
    answer: 'Yes, we accept most major insurance providers including Star Health, HDFC Ergo, ICICI Lombard, and others. Please contact us to verify your specific insurance coverage.',
  },
  {
    question: 'How can I book an appointment?',
    answer: 'You can book an appointment through our online form, call us at 1234567890, or visit our clinic directly at 123 Whitefield Main Road, Bengaluru.',
  },
  {
    question: 'What should I bring for my first visit?',
    answer: 'Please bring a valid ID proof, insurance card (if applicable), list of current medications, and any previous medical records or test reports.',
  },
  {
    question: 'Do you provide same-day appointments?',
    answer: 'Yes, we offer same-day appointments based on availability. Please call us to check slot availability or visit our emergency services for urgent care.',
  },
  {
    question: 'Where is your clinic located?',
    answer: 'We are located at 123 Whitefield Main Road, Bengaluru, Karnataka 560066. The clinic has ample parking space and is easily accessible by public transport.',
  },
];

export function FAQ() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Find answers to common questions about our services and procedures
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <AccordionItem 
                value={`item-${index}`}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="px-4 sm:px-6 py-4 sm:py-5 text-left hover:no-underline hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 pr-4 text-sm sm:text-base">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-4 sm:px-6 pb-4 sm:pb-5 text-gray-600 text-sm sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}