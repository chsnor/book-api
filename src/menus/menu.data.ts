export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวผัดกะเพราหมูสับ', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 50, spicyLevel: 4 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำหมูเด้ง', shop: 'เจ๊หมวยก๋วยเตี๋ยว', category: 'noodle', price: 55, spicyLevel: 3 },
  { id: 3, name: 'ชาไทยเย็น', shop: 'ชงดีคาเฟ่', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'ข้าวหมูทอดกระเทียม', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 50, spicyLevel: 1 },
  { id: 5, name: 'บะหมี่หมูแดงแห้ง', shop: 'เจ๊หมวยก๋วยเตี๋ยว', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 6, name: 'ข้าวเหนียวมะม่วง', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 7, name: 'กาแฟอเมริกาโน่เย็น', shop: 'ชงดีคาเฟ่', category: 'drink', price: 45, spicyLevel: 0 },
  { id: 8, name: 'ข้าวแกงเขียวหวานไก่', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 9, name: 'เย็นตาโฟทะเล', shop: 'เจ๊หมวยก๋วยเตี๋ยว', category: 'noodle', price: 65, spicyLevel: 2 },
  { id: 10, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 40, spicyLevel: 0 },
];
