import { PrismaClient } from '@prisma/client';

// Create a singleton Prisma client
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development'
    ? ['query', 'info', 'warn', 'error']
    : ['error'],
});

// Test connection on startup
prisma.$connect()
  .then(() => {
    console.log('✅ Prisma Client connected to database');
  })
  .catch((error) => {
    console.error('❌ Prisma Client failed to connect:', error);
    process.exit(1);
  });

export { prisma };
