
import { sendbyte } from "./sendbyte";

interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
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
    });

    return { success: true, messageId: id };
  } catch (error) {
    console.error("Email sending failed:", error);

    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An unexpected email error occurred.",
    };
  }
}
