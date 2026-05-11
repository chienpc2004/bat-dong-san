const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const properties = await prisma.property.findMany({
    include: {
      images: true,
    }
  });
  console.log('--- PROPERTY IMAGES ---');
  properties.forEach(p => {
    console.log(`Property: ${p.title}`);
    p.images.forEach(img => {
      console.log(`  - URL: ${img.url}`);
    });
  });
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
