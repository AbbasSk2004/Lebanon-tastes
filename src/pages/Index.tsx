import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryNav from '@/components/CategoryNav';
import MenuCategory from '@/components/MenuCategory';
import Offers from '@/components/Offers';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { menu, categories } from '@/data/menu';
import heroImage from '@/assets/hero-bg.jpg';

const Index = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter menu items based on search and category
  const filteredMenu = useMemo(() => {
    const result: Record<string, typeof menu[string]> = {};
    
    Object.entries(menu).forEach(([categoryName, items]) => {
      // Filter by category
      if (activeCategory !== 'all' && categoryName !== activeCategory) {
        return;
      }

      // Filter by search
      const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (filteredItems.length > 0) {
        result[categoryName] = filteredItems;
      }
    });

    return result;
  }, [activeCategory, searchQuery]);

  // Map category names to icons
  const getCategoryIcon = (categoryName: string) => {
    const cat = categories.find(
      (c) => c.name === categoryName || categoryName.includes(c.name)
    );
    return cat?.icon || '🍽️';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero heroImage={heroImage} />

      {/* Menu Section */}
      <section id="menu" className="py-16">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-8" dir="rtl">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              قائمة الطعام
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              اختر من تشكيلتنا الواسعة من الأكلات اللذيذة
            </p>
          </div>

          {/* Category Navigation */}
          <CategoryNav
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          {/* Menu Categories */}
          <div className="mt-8">
            {Object.keys(filteredMenu).length === 0 ? (
              <div className="text-center py-12" dir="rtl">
                <p className="text-xl text-muted-foreground">
                  لم يتم العثور على نتائج للبحث "{searchQuery}"
                </p>
              </div>
            ) : (
              Object.entries(filteredMenu).map(([categoryName, items]) => (
                <MenuCategory
                  key={categoryName}
                  categoryName={categoryName}
                  items={items}
                  icon={getCategoryIcon(categoryName)}
                />
              ))
            )}
          </div>
        </div>
      </section>

      <Offers />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
