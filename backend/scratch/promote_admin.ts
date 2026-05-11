import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const email = 'vuducchien2004@gmail.com';
  const user = await prisma.user.update({
    where: { email },
    data: { role: 'ADMIN' }
  });
  console.log(`✅ Successfully promoted ${email} to ADMIN role.`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
