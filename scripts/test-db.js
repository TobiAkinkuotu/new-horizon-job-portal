const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    const count = await prisma.user.count();
    console.log('Successfully connected to Prisma. User count:', count);
    process.exit(0);
  } catch (err) {
    console.error('Failed to connect to Prisma:', err);
    process.exit(1);
  }
}

main();
