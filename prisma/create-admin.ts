import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const supabaseUserId = "8d0f34e3-1d15-41b6-9e09-ba7666ba2266";
  const email = "olusanya296@gmail.com";

  const admin = await prisma.admin.upsert({
    where: { supabaseUserId },
    update: { email },
    create: { supabaseUserId, email },
  });

  console.log("Admin registered:", admin.email);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
