// data/menu.ts - lebanon Restaurant Menu Data
export type MenuItem = {
  id: string;
  name: string; // Arabic
  description?: string;
  price: string; // "L.L. 250,000" format
  category: string;
  image?: string;
};

export type Offer = {
  id: string;
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  badge?: string;
};

export const categories = [
  { id: 'sandwiches', name: 'سندويشات', icon: '🥪' },
  { id: 'meals', name: 'وجبات', icon: '🍽️' },
  { id: 'manakish', name: 'مناقيش', icon: '🫓' },
  { id: 'pizza', name: 'بيتزا', icon: '🍕' },
  { id: 'sides', name: 'إضافات', icon: '🍟' },
];

export const menu: Record<string, MenuItem[]> = {
  "سندويشات": [
    { id: 's1', name: 'بطاطا', price: 'L.L. 150,000', category: 'سندويشات' },
    { id: 's2', name: 'طاووق', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's3', name: 'سوده', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's4', name: 'مقانق', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's5', name: 'سجق', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's6', name: 'دجاج', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's7', name: 'كريسبي', price: 'L.L. 300,000', category: 'سندويشات' },
    { id: 's8', name: 'أسكلوب', price: 'L.L. 300,000', category: 'سندويشات' },
    { id: 's9', name: 'تويستر', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's10', name: 'شاورما دجاج', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's11', name: 'شاورما لحمه', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's12', name: 'قريدس', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's13', name: 'روستو', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's14', name: 'فيليه سمك', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's15', name: 'زنجر', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's16', name: 'همبرغر', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's17', name: 'تشكن برغر', price: 'L.L. 250,000', category: 'سندويشات' },
    { id: 's18', name: 'فاهيتا', price: 'L.L. 400,000', category: 'سندويشات' },
    { id: 's19', name: 'فرانسيسكو', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's20', name: 'تشكن ساب', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's21', name: 'تشاينيز', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's22', name: 'مكسيكانا', price: 'L.L. 350,000', category: 'سندويشات' },
    { id: 's23', name: 'ستيك', price: 'L.L. 350,000', category: 'سندويشات' },
  ],
  "وجبات": [
    { id: 'm1', name: 'كريسبي ٣ قطع', price: 'L.L. 500,000', category: 'وجبات' },
    { id: 'm2', name: 'كريسبي ٤ قطع', price: 'L.L. 600,000', category: 'وجبات' },
    { id: 'm3', name: 'كريسبي ٦ قطع', price: 'L.L. 800,000', category: 'وجبات' },
    { id: 'm4', name: 'كريسبي ٨ قطع', price: 'L.L. 1,000,000', category: 'وجبات' },
    { id: 'm5', name: 'ناغتس ٦ قطع', price: 'L.L. 500,000', category: 'وجبات' },
    { id: 'm6', name: 'بروستد ٤ قطع', price: 'L.L. 700,000', category: 'وجبات' },
    { id: 'm7', name: 'كميكاز', price: 'L.L. 500,000', category: 'وجبات' },
    { id: 'm8', name: 'كميكاز دبل', price: 'L.L. 750,000', category: 'وجبات' },
    { id: 'm9', name: 'وجبة فاهيتا', price: 'L.L. 700,000', category: 'وجبات' },
    { id: 'm10', name: 'وجبة همبرغر', price: 'L.L. 550,000', category: 'وجبات' },
    { id: 'm11', name: 'وجبة أسكلوب', price: 'L.L. 600,000', category: 'وجبات' },
    { id: 'm12', name: 'وجبة زنجر', price: 'L.L. 600,000', category: 'وجبات' },
    { id: 'm13', name: 'وجبة شاورما دجاج', price: 'L.L. 500,000', category: 'وجبات' },
    { id: 'm14', name: 'وجبة شاورما لحمة', price: 'L.L. 600,000', category: 'وجبات' },
    { id: 'm15', name: 'وجبة تشكن ساب', price: 'L.L. 600,000', category: 'وجبات' },
    { id: 'm16', name: 'وجبة نص فروج', price: 'L.L. 700,000', category: 'وجبات' },
    { id: 'm17', name: 'فروج غاز', price: 'L.L. 1,000,000', category: 'وجبات' },
    { id: 'm18', name: 'فروج فحم', price: 'L.L. 1,400,000', category: 'وجبات' },
    { id: 'm19', name: 'فروج بروستد', price: 'L.L. 1,400,000', category: 'وجبات' },
    { id: 'm20', name: 'نصف فروج غاز', price: 'L.L. 550,000', category: 'وجبات' },
    { id: 'm21', name: 'نصف فروج فحم', price: 'L.L. 700,000', category: 'وجبات' },
    { id: 'm22', name: 'نصف فروج بروستد', price: 'L.L. 700,000', category: 'وجبات' },
  ],
  "مناقيش": [
    { id: 'ma1', name: 'زعتر', price: 'L.L. 50,000', category: 'مناقيش' },
    { id: 'ma2', name: 'جبنة', price: 'L.L. 150,000', category: 'مناقيش' },
    { id: 'ma3', name: 'قشقوان', price: 'L.L. 200,000', category: 'مناقيش' },
    { id: 'ma4', name: 'عكاوي موتزريلا', price: 'L.L. 200,000', category: 'مناقيش' },
    { id: 'ma5', name: '٣ اجبان', price: 'L.L. 200,000', category: 'مناقيش' },
    { id: 'ma6', name: 'عكاوي وحلوم', price: 'L.L. 200,000', category: 'مناقيش' },
    { id: 'ma7', name: 'كشك', price: 'L.L. 100,000', category: 'مناقيش' },
    { id: 'ma8', name: 'لبنة', price: 'L.L. 100,000', category: 'مناقيش' },
    { id: 'ma9', name: 'بندورة وبصل', price: 'L.L. 100,000', category: 'مناقيش' },
    { id: 'ma10', name: 'بندورة وبصل وجبنة', price: 'L.L. 150,000', category: 'مناقيش' },
    { id: 'ma11', name: 'زعلانه', price: 'L.L. 250,000', category: 'مناقيش' },
    { id: 'ma12', name: 'سبانخ', price: 'L.L. 100,000', category: 'مناقيش' },
    { id: 'ma13', name: 'كفته', price: 'L.L. 200,000', category: 'مناقيش' },
    { id: 'ma14', name: 'كفته مع جبنة', price: 'L.L. 250,000', category: 'مناقيش' },
    { id: 'ma15', name: 'لحمه', price: 'L.L. 200,000', category: 'مناقيش' },
    { id: 'ma16', name: 'سجق', price: 'L.L. 200,000', category: 'مناقيش' },
    { id: 'ma17', name: 'سجق وجبنة', price: 'L.L. 250,000', category: 'مناقيش' },
    { id: 'ma18', name: 'مرتديلا وجبنة', price: 'L.L. 250,000', category: 'مناقيش' },
    { id: 'ma19', name: 'حبش وجبنة', price: 'L.L. 250,000', category: 'مناقيش' },
    { id: 'ma20', name: 'ببروني وجبنة', price: 'L.L. 250,000', category: 'مناقيش' },
    { id: 'ma21', name: 'فاهيتا منقوشة', price: 'L.L. 400,000', category: 'مناقيش' },
    { id: 'ma22', name: 'بيكاسو', price: 'L.L. 400,000', category: 'مناقيش' },
  ],
  "بيتزا": [
    { id: 'p1', name: 'مرغريتا (صغيرة)', price: 'L.L. 250,000', category: 'بيتزا' },
    { id: 'p2', name: 'مرغريتا (وسط)', price: 'L.L. 400,000', category: 'بيتزا' },
    { id: 'p3', name: 'مرغريتا (كبيرة)', price: 'L.L. 500,000', category: 'بيتزا' },
    { id: 'p4', name: 'ببروني (صغيرة)', price: 'L.L. 300,000', category: 'بيتزا' },
    { id: 'p5', name: 'ببروني (وسط)', price: 'L.L. 500,000', category: 'بيتزا' },
    { id: 'p6', name: 'ببروني (كبيرة)', price: 'L.L. 600,000', category: 'بيتزا' },
    { id: 'p7', name: 'قريدس (صغيرة)', price: 'L.L. 300,000', category: 'بيتزا' },
    { id: 'p8', name: 'قريدس (وسط)', price: 'L.L. 500,000', category: 'بيتزا' },
    { id: 'p9', name: 'قريدس (كبيرة)', price: 'L.L. 600,000', category: 'بيتزا' },
    { id: 'p10', name: 'سجق (صغيرة)', price: 'L.L. 300,000', category: 'بيتزا' },
    { id: 'p11', name: 'سجق (وسط)', price: 'L.L. 500,000', category: 'بيتزا' },
    { id: 'p12', name: 'سجق (كبيرة)', price: 'L.L. 600,000', category: 'بيتزا' },
    { id: 'p13', name: 'باربكيو تشكن (صغيرة)', price: 'L.L. 300,000', category: 'بيتزا' },
    { id: 'p14', name: 'باربكيو تشكن (وسط)', price: 'L.L. 500,000', category: 'بيتزا' },
    { id: 'p15', name: 'باربكيو تشكن (كبيرة)', price: 'L.L. 600,000', category: 'بيتزا' },
    { id: 'p16', name: 'خضره لبنانيه (صغيرة)', price: 'L.L. 250,000', category: 'بيتزا' },
    { id: 'p17', name: 'خضره لبنانيه (وسط)', price: 'L.L. 400,000', category: 'بيتزا' },
    { id: 'p18', name: 'خضره لبنانيه (كبيرة)', price: 'L.L. 600,000', category: 'بيتزا' },
    { id: 'p19', name: 'ميكس (صغيرة)', price: 'L.L. 350,000', category: 'بيتزا' },
    { id: 'p20', name: 'ميكس (وسط)', price: 'L.L. 550,000', category: 'بيتزا' },
    { id: 'p21', name: 'ميكس (كبيرة)', price: 'L.L. 700,000', category: 'بيتزا' },
  ],
  "إضافات": [
    { id: 'e1', name: 'صحن بطاطا', price: 'L.L. 350,000', category: 'إضافات' },
    { id: 'e2', name: 'علبة بطاطا', price: 'L.L. 150,000', category: 'إضافات' },
    { id: 'e3', name: 'علبة ثوم وسط', price: 'L.L. 50,000', category: 'إضافات' },
    { id: 'e4', name: 'علبة ثوم كبيره', price: 'L.L. 150,000', category: 'إضافات' },
    { id: 'e5', name: 'علبة صوص وسط', price: 'L.L. 60,000', category: 'إضافات' },
    { id: 'e6', name: 'علبة صوص كبيره', price: 'L.L. 200,000', category: 'إضافات' },
    { id: 'e7', name: 'علبة سلطه وسط', price: 'L.L. 50,000', category: 'إضافات' },
    { id: 'e8', name: 'علبة سلطه كبيره', price: 'L.L. 100,000', category: 'إضافات' },
    { id: 'e9', name: 'علبة شدر وسط', price: 'L.L. 150,000', category: 'إضافات' },
    { id: 'e10', name: 'علبة شدر كبيره', price: 'L.L. 300,000', category: 'إضافات' },
    { id: 'e11', name: 'كعكي جبنه', price: 'L.L. 150,000', category: 'إضافات' },
  ],
};

export const offers: Offer[] = [
  { id: 'of1', name: '٢ شاورما دجاج', description: 'عرض خاص للزوجين', price: 'L.L. 400,000', originalPrice: 'L.L. 500,000', badge: 'الأكثر طلباً' },
  { id: 'of2', name: '١ شاورما لحمه + ١ شاورما دجاج', description: 'عرض مشكل', price: 'L.L. 500,000', originalPrice: 'L.L. 600,000' },
  { id: 'of3', name: '٢ طاووق مشوي', description: 'عرض صحي', price: 'L.L. 450,000', originalPrice: 'L.L. 550,000' },
  { id: 'of4', name: '١ لحمه مشوي + ١ طاووق مشوي', description: 'عرض مشكل مشاوي', price: 'L.L. 500,000', originalPrice: 'L.L. 650,000' },
  { id: 'of5', name: '١ همبرغر + ١ زنجر', description: 'عرض برجر', price: 'L.L. 500,000', originalPrice: 'L.L. 600,000' },
  { id: 'of6', name: '١ فاهيتا + ١ همبرغر', description: 'عرض ميكس', price: 'L.L. 550,000', originalPrice: 'L.L. 650,000' },
  { id: 'of7', name: '١ فاهيتا + ١ تشكن ساب', description: 'عرض دبل', price: 'L.L. 650,000', originalPrice: 'L.L. 750,000', badge: 'عرض جديد' },
  { id: 'of8', name: '٢ فاهيتا', description: 'عرض فاهيتا دبل', price: 'L.L. 650,000', originalPrice: 'L.L. 800,000' },
  { id: 'of9', name: '١ سجق + ١ مقانق', description: 'عرض لبناني', price: 'L.L. 450,000', originalPrice: 'L.L. 500,000' },
  { id: 'of10', name: '٢ سوده دجاج', description: 'عرض دجاج', price: 'L.L. 400,000', originalPrice: 'L.L. 500,000' },
  { id: 'of11', name: '١ فروج غاز + ١ فروج فحم', description: 'عرض فروج دبل', price: '$21', badge: 'عرض عائلي' },
  { id: 'of12', name: '١ فروج بروستد + ١ فروج فحم', description: 'عرض فروج مشكل', price: '$24' },
  { id: 'of13', name: '١ فروج بروستد + ١ فروج فحم + ١ فروج غاز', description: 'عرض العائلة الكبيرة', price: '$33', badge: 'أفضل قيمة' },
];

export const restaurantInfo = {
  name: 'مطعم',
  nameEn: 'مطعم',
  tagline: 'أطيب السندويشات والمناقيش',
  phone: ['1/234678', '01/456789'],
  location: 'بيروت-طريق مطار',
  social: {
    instagram: 'Restaurant_lebanon',
    tiktok: 'Restaurant_lebanon',
  },
};
