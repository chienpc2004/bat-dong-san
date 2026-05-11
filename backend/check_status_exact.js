import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const properties = await prisma.property.findMany({
    select: {
      id: true,
      status: true
    }
  });
  properties.forEach(p => {
    console.log(`ID: ${p.id}, Status: "${p.status}" (Length: ${p.status.length})`);
  });
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
