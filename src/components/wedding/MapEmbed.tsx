import { motion } from 'framer-motion';

interface Props {
  query: string;
  title: string;
}

const MapEmbed = ({ query, title }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
    className="overflow-hidden border border-border/40 aspect-video ring-1 ring-border/20 ring-offset-4 ring-offset-background"
  >
    <iframe
      title={title}
      width="100%"
      height="100%"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(query)}`}
    />
  </motion.div>
);

export default MapEmbed;
