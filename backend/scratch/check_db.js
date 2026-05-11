import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const blogs = await prisma.blogPost.count();
  const properties = await prisma.property.count();
  console.log(`Blogs: ${blogs}`);
  console.log(`Properties: ${properties}`);
}
main().catch(console.error).finally(() => prisma.$disconnect());
