import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="gradient-hero text-primary-foreground py-10 md:py-12">
      <div className="container mx-auto px-4" dir="rtl">
        <motion.div
          className="border-t border-white/20 pt-6 text-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm md:text-base text-primary-foreground/90">
            <span>powered by</span>{' '}
            <span className="mx-1 font-semibold text-white">Skaiki.dev</span>
            <span> rest © {new Date().getFullYear()}</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
