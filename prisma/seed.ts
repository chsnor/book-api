import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { books } from '../src/books/book.data.js';
import { menus } from '../src/menus/menu.data.js';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

try {
  await prisma.$transaction([
    ...books.map((book) =>
      prisma.book.upsert({
        where: { id: book.id },
        create: book,
        update: {},
      }),
    ),
    ...menus.map((menu) =>
      prisma.menu.upsert({
        where: { id: menu.id },
        create: menu,
        update: {},
      }),
    ),
  ]);
  console.log('ข้อมูลตั้งต้นพร้อมแล้ว', books.length, 'books,', menus.length, 'menus');
} finally {
  await prisma.$disconnect();
}