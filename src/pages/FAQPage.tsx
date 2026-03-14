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
    answer: "There's plenty of free parking on site.",
  },
  {
    question: "What's the dress code?",
    answer: "Please check our Schedule for the dress code but main thing is you're comfortable!",
  },
];

const FAQItem = ({ question, answer, index }: { question: string; answer: string; index: number }) => {
  const [open, setOpen] = useState(false);

  return (
    <AnimatedSection delay={index * 0.08}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-7 border-b border-border/60 group"
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors duration-300">
            {question}
          </h3>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="shrink-0"
          >
            <ChevronDown size={18} className="text-primary" />
          </motion.div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
              className="overflow-hidden"
            >
              <p className="font-sans text-sm text-muted-foreground leading-[1.9] pt-4 pr-8">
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
      <section className="py-28 md:py-36 px-6 bg-background">
        <AnimatedSection className="max-w-2xl mx-auto text-center mb-16">
          <p className="font-sans text-[10px] tracking-[0.6em] uppercase text-primary mb-4">Information</p>
          <h2 className="font-display text-4xl md:text-6xl text-foreground">FAQ</h2>
          <div className="divider-ornament max-w-xs mx-auto mt-6">
            <span className="font-display text-primary italic text-sm">♦</span>
          </div>
        </AnimatedSection>

        <div className="max-w-2xl mx-auto">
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
