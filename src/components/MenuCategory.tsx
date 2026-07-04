import { motion } from 'framer-motion';
import MenuItemCard from './MenuItemCard';
import type { MenuItem } from '@/data/menu';

interface MenuCategoryProps {
  categoryName: string;
  items: MenuItem[];
  icon?: string;
}

const MenuCategory = ({ categoryName, items, icon }: MenuCategoryProps) => {
  return (
    <motion.section
      id={`category-${categoryName}`}
      className="py-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Category Header */}
      <motion.div
        className="flex items-center gap-3 mb-6"
        dir="rtl"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        {icon && <span className="text-3xl">{icon}</span>}
        <h3 className="text-2xl md:text-3xl font-black text-foreground">
          {categoryName}
        </h3>
        <div className="flex-1 h-1 bg-gradient-to-l from-transparent via-primary/30 to-primary rounded-full" />
      </motion.div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <MenuItemCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </motion.section>
  );
};

export default MenuCategory;
