import { sendEmail } from "../src/lib/sendbyte/email.ts";

const result = await sendEmail({
  to: process.env.ADMIN_EMAIL,
  subject: "Isiche Store - Email Utility Test",
  html: "<h2>Email utility working!</h2><p>Our reusable email function is connected.</p>",
});

console.log(result);
