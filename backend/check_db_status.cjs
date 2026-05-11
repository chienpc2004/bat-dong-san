const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const properties = await prisma.property.findMany({
    include: {
      images: true,
      features: true,
    }
  });
  console.log('--- ALL PROPERTIES ---');
  properties.forEach(p => {
    console.log(`ID: ${p.id}, Title: ${p.title}, Status: ${p.status}, userId: ${p.userId}`);
  });
  
  const available = await prisma.property.findMany({
    where: { status: 'Available' }
  });
  console.log('\n--- AVAILABLE PROPERTIES ---');
  console.log('Count:', available.length);
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
