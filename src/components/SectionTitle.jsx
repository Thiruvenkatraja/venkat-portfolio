import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

export default function SectionTitle({ children }) {
  return (
    <div className="title-wrap">
      <h2 className="section-title">
        <span className="title-mask">
          <motion.span
            className="title-text"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease }}
          >
            {children}
          </motion.span>
        </span>
      </h2>
      <motion.span
        className="title-bar"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
      />
    </div>
  );
}
