import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';

const faqs = [
  {
    question: "When's the RSVP deadline?",
    answer: "Please RSVP by 15th July so we can have an accurate headcount. We can't wait to celebrate together!",
  },
  {
    question: 'Can I bring a plus one?',
    answer: "Due to limited space, we're only able to accommodate the guests listed on the invitation. Thank you so much for understanding!",
  },
  {
    question: 'Where can I park?',
    answer: "There's plenty of free parking on site at both venues.",
  },
  {
    question: "What's the dress code?",
    answer: "For the ceremony, we encourage cultural attire to honour the tradition. For the reception, the dress code is black tie — lehengas, dresses, sarees, and suits are all welcome. The main thing is that you're comfortable!",
  },
];

const FAQItem = ({ question, answer, index }: { question: string; answer: string; index: number }) => {
  const [open, setOpen] = useState(false);

  return (
    <AnimatedSection delay={index * 0.08}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-8 border-b border-border/40 group"
      >
        <div className="flex items-center justify-between gap-6">
          <h3 className="font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors duration-500">
            {question}
          </h3>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            className="shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center ring-1 ring-primary/10"
          >
            <ChevronDown size={16} className="text-primary" />
          </motion.div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
              className="overflow-hidden"
            >
              <p className="font-sans text-sm text-muted-foreground leading-[2] pt-5 pr-12">
                {answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </AnimatedSection>
  );
};

const FAQPage = () => {
  return (
    <div className="pt-16">
      <section className="py-28 md:py-36 px-6 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-foreground/[0.015] to-transparent" />
        <AnimatedSection className="max-w-2xl mx-auto text-center mb-20 relative z-10">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="font-sans text-[10px] uppercase text-primary mb-5"
          >
            Information
          </motion.p>
          <h2 className="font-display text-4xl md:text-6xl text-foreground">FAQ</h2>
          <div className="divider-ornament max-w-[200px] mx-auto mt-8">
            <span className="font-display text-primary/60 italic text-xs">✦</span>
          </div>
        </AnimatedSection>

        <div className="max-w-2xl mx-auto relative z-10">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} index={i} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQPage;
