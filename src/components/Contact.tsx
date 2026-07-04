import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { restaurantInfo } from '@/data/menu';

// TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const Contact = () => {
  return (
    <section id="contact" className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          dir="rtl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            تواصل معنا
          </h2>
          <p className="text-lg text-muted-foreground">
            نحن بانتظار طلباتكم
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone Numbers */}
          {restaurantInfo.phone.map((phone, index) => (
            <motion.a
              key={phone}
              href={`tel:${phone.replace('/', '')}`}
              className="menu-card flex flex-col items-center text-center p-6 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="w-16 h-16 gradient-hero rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">اتصل بنا</h3>
              <p className="text-primary font-bold text-xl" dir="ltr">{phone}</p>
            </motion.a>
          ))}

          {/* Location */}
          <motion.div
            className="menu-card flex flex-col items-center text-center p-6"
            dir="rtl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
              <MapPin className="w-8 h-8 text-secondary-foreground" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">موقعنا</h3>
            <p className="text-muted-foreground">{restaurantInfo.location}</p>
          </motion.div>

          {/* Hours */}
          <motion.div
            className="menu-card flex flex-col items-center text-center p-6"
            dir="rtl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
              <Clock className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="font-bold text-lg text-foreground mb-2">ساعات العمل</h3>
            <p className="text-muted-foreground">كل يوم من ١٠ صباحاً حتى ١٢ ليلاً</p>
          </motion.div>
        </div>

        {/* Social Media */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-foreground mb-6" dir="rtl">
            تابعنا على
          </h3>
          <div className="flex justify-center gap-4">
            <motion.a
              href={`https://instagram.com/${restaurantInfo.social.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center text-white shadow-lg"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="w-7 h-7" />
            </motion.a>
            <motion.a
              href={`https://tiktok.com/@${restaurantInfo.social.tiktok}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-black rounded-xl flex items-center justify-center text-white shadow-lg"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <TikTokIcon className="w-7 h-7" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
