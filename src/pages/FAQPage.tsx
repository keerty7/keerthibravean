import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useGuest } from '@/contexts/GuestContext';
import AnimatedSection from '@/components/wedding/AnimatedSection';
import Footer from '@/components/wedding/Footer';

const getDressCodeAnswer = (invitedToReception: boolean) => {
  if (invitedToReception) {
    return "For the ceremony, we encourage cultural attire to honour the tradition. For the reception, the dress code is black tie — lehengas, dresses, sarees, and suits are all welcome. The main thing is that you're comfortable!";
  }
  return "For the ceremony, we encourage cultural attire to honour the tradition. The main thing is that you're comfortable!";
};

const baseFaqs = [
  {
    question: "When's the RSVP deadline?",
    answer: "Please RSVP by 31st July so we can have an accurate headcount. We can't wait to celebrate together!",
  },
  {
    question: 'Can I bring a plus one?',
    answer: "Due to limited space, we're only able to accommodate the guests listed on the invitation. Thank you so much for understanding!",
  },
  {
    question: 'Where can I park?',
    answer: "There's plenty of free parking on site.",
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

const AskQuestionForm = () => {
  const [name, setName] = useState('');
  const [question, setQuestion] = useState('');
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !question.trim()) return;

    setSending(true);

    const mailtoLink = `mailto:keerthibravean@gmail.com?subject=${encodeURIComponent(`Wedding Question from ${name.trim()}`)}&body=${encodeURIComponent(question.trim())}`;
    window.open(mailtoLink, '_blank');

    toast({
      title: 'Opening your email client',
      description: "Your question is ready to send. Thank you!",
    });

    setSending(false);
    setName('');
    setQuestion('');
  };

  return (
    <AnimatedSection delay={0.3}>
      <div className="mt-20 pt-16 border-t border-border/20">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.6em' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="font-sans text-xs uppercase text-gold mb-5 font-medium"
          >
            Still curious?
          </motion.p>
          <h3 className="font-display text-2xl md:text-3xl text-foreground">
            Ask Us Anything
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-6">
          <div>
            <label htmlFor="faq-name" className="block font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-medium">
              Your Name
            </label>
            <input
              id="faq-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={100}
              className="w-full bg-transparent border-b border-border/60 focus:border-primary py-3 font-sans text-sm text-foreground outline-none transition-colors duration-500 placeholder:text-muted-foreground/40"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label htmlFor="faq-question" className="block font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-medium">
              Your Question
            </label>
            <textarea
              id="faq-question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
              maxLength={1000}
              rows={4}
              className="w-full bg-transparent border-b border-border/60 focus:border-primary py-3 font-sans text-sm text-foreground outline-none transition-colors duration-500 placeholder:text-muted-foreground/40 resize-none"
              placeholder="What would you like to know?"
            />
          </div>
          <div className="pt-4 text-center">
            <button
              type="submit"
              disabled={sending || !name.trim() || !question.trim()}
              className="inline-flex items-center gap-3 px-10 py-4 border border-gold/40 bg-gold/5 hover:bg-gold/10 hover:border-gold/60 text-foreground font-sans text-xs tracking-[0.3em] uppercase transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed font-medium"
            >
              <Send size={14} className="text-gold" />
              Send Question
            </button>
          </div>
        </form>
      </div>
    </AnimatedSection>
  );
};

const FAQPage = () => {
  const { isInvitedToReception } = useGuest();

  const faqs = [
    ...baseFaqs,
    {
      question: "What's the dress code?",
      answer: getDressCodeAnswer(isInvitedToReception),
    },
  ];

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
            className="font-sans text-xs uppercase text-gold mb-5 font-medium"
          >
            Information
          </motion.p>
          <h2 className="font-display text-4xl md:text-6xl text-foreground">FAQs</h2>
          <div className="divider-ornament max-w-[200px] mx-auto mt-8">
            <span className="font-display text-gold/60 italic text-sm">✦</span>
          </div>
        </AnimatedSection>

        <div className="max-w-2xl mx-auto relative z-10">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} index={i} />
          ))}

          <AskQuestionForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQPage;
