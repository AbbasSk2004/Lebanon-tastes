import { motion } from 'framer-motion';
import { Sparkles, Tag, Flame } from 'lucide-react';
import { offers } from '@/data/menu';

const Offers = () => {
  return (
    <section id="offers" className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          dir="rtl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 offer-badge text-lg px-6 py-2 mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Flame className="w-5 h-5" />
            <span>عروض حصرية</span>
            <Flame className="w-5 h-5" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            عروض 
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            استفد من عروضنا واحصل على أطيب الأكلات بأفضل الأسعار
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              className="relative bg-card rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              dir="rtl"
            >
              {/* Gradient Top */}
              <div className="h-2 gradient-offer" />
              
              <div className="p-6">
                {/* Badge */}
                {offer.badge && (
                  <motion.span
                    className="inline-flex items-center gap-1 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full mb-3"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Sparkles className="w-3 h-3" />
                    {offer.badge}
                  </motion.span>
                )}

                {/* Offer Name */}
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {offer.name}
                </h3>
                
                <p className="text-muted-foreground mb-4">
                  {offer.description}
                </p>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black text-primary">
                      {offer.price}
                    </span>
                    {offer.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {offer.originalPrice}
                      </span>
                    )}
                  </div>
                  <Tag className="w-6 h-6 text-secondary" />
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
