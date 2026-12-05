
import { sendbyte } from "./sendbyte";

interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  idempotencyKey?: string;
}

interface SendEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
  idempotencyKey,
}: SendEmailOptions): Promise<SendEmailResult> {
  const from = process.env.SENDBYTE_FROM_EMAIL;

  if (!from) {
    return {
      success: false,
      error: "SENDBYTE_FROM_EMAIL is not configured.",
    };
  }

  try {
    const { id } = await sendbyte.emails.send({
      from,
      to,
      subject,
      html,
      text,
      ...(idempotencyKey ? { idempotency_key: idempotencyKey } : {}),
    });

    return { success: true, messageId: id };
  } catch {
    console.error("Email sending failed.");

    return {
      success: false,
      error: "Email delivery failed.",
    };
  }
}
