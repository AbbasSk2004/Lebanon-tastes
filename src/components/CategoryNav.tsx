import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface CategoryNavProps {
  categories: { id: string; name: string; icon: string }[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const CategoryNav = ({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: CategoryNavProps) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const menuSection = document.getElementById('menu');
      if (menuSection) {
        const rect = menuSection.getBoundingClientRect();
        setIsSticky(rect.top <= 80);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className={`${
        isSticky
          ? 'fixed top-16 left-0 right-0 z-40 bg-card/95 backdrop-blur-md shadow-lg py-3'
          : 'py-4'
      } transition-all duration-300`}
    >
      <div className="container mx-auto px-4">
        {/* Search Bar */}
        <div className="mb-4" dir="rtl">
          <div className="relative max-w-md mx-auto md:mx-0">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث في القائمة..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pr-10 pl-4 py-3 rounded-full bg-muted border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" dir="rtl">
          <motion.button
            className={`category-chip flex-shrink-0 ${
              activeCategory === 'all' ? 'category-chip-active' : 'category-chip-inactive'
            }`}
            onClick={() => onCategoryChange('all')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🍽️ الكل
          </motion.button>
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              className={`category-chip flex-shrink-0 ${
                activeCategory === cat.name ? 'category-chip-active' : 'category-chip-inactive'
              }`}
              onClick={() => onCategoryChange(cat.name)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.icon} {cat.name}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryNav;
