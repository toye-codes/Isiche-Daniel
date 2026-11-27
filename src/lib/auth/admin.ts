import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function requireAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const userId = data?.claims?.sub;

  if (error || !userId) {
    redirect("/admin/login");
  }

  const admin = await prisma.admin.findUnique({
    where: {
      supabaseUserId: userId,
    },
  });

  if (!admin) {
    redirect("/admin/login");
  }

  return admin;
}
