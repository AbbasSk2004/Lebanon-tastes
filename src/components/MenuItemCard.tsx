import { motion } from 'framer-motion';
import type { MenuItem } from '@/data/menu';

interface MenuItemCardProps {
  item: MenuItem;
  index: number;
}

const MenuItemCard = ({ item, index }: MenuItemCardProps) => {
  return (
    <motion.div
      className="menu-card relative flex items-center justify-between gap-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      dir="rtl"
    >
      {/* Item Info */}
      <div className="flex-1">
        <h4 className="font-bold text-lg text-foreground">
          {item.name}
        </h4>
        {item.description && (
          <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
        )}
      </div>

      {/* Price */}
      <div className="text-left">
        <span className="font-bold text-primary text-lg whitespace-nowrap">
          {item.price}
        </span>
      </div>
    </motion.div>
  );
};

export default MenuItemCard;
