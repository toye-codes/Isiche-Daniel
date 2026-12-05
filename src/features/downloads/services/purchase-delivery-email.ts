export type PurchaseDeliveryEmailItem = {
  productName: string;
  quantity: number;
};

export type PurchaseDeliveryEmailInput = {
  customerName: string;
  orderReference: string;
  items: PurchaseDeliveryEmailItem[];
  downloadUrl: string;
  expiresAt: Date;
};

export type PurchaseDeliveryEmail = {
  subject: string;
  html: string;
  text: string;
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return character;
    }
  });
}

function formatExpiry(expiresAt: Date): string {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "long",
    timeZone: "Africa/Lagos",
  }).format(expiresAt);
}

function formatItemLabel(item: PurchaseDeliveryEmailItem): string {
  return item.quantity > 1
    ? `${item.productName} (x${item.quantity})`
    : item.productName;
}

export function buildPurchaseDeliveryEmail({
  customerName,
  orderReference,
  items,
  downloadUrl,
  expiresAt,
}: PurchaseDeliveryEmailInput): PurchaseDeliveryEmail {
  const greetingName = customerName.trim();
  const greeting = greetingName ? `Hi ${greetingName},` : "Hello,";
  const expiry = formatExpiry(expiresAt);
  const itemLabels = items.map(formatItemLabel);
  const itemListHtml = itemLabels
    .map((label) => `<li>${escapeHtml(label)}</li>`)
    .join("");
  const itemListText = itemLabels.map((label) => `- ${label}`).join("\n");
  const escapedReference = escapeHtml(orderReference);
  const escapedDownloadUrl = escapeHtml(downloadUrl);

  const subject = `Your Isiche Store download link - ${orderReference}`;

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1f1f1f; line-height: 1.6;">
      <p>${escapeHtml(greeting)}</p>
      <p>Thank you for your purchase from Isiche Store.</p>
      <p><strong>Order reference:</strong> ${escapedReference}</p>
      <p><strong>Your items:</strong></p>
      <ul>${itemListHtml}</ul>
      <p>
        <a href="${escapedDownloadUrl}" style="display: inline-block; background: #b3131b; color: #ffffff; padding: 12px 20px; border-radius: 6px; text-decoration: none;">
          Download your files
        </a>
      </p>
      <p>
        This link expires on ${escapeHtml(expiry)}, 30 days from the date of this email.
        Keep it private and do not share it.
      </p>
      <p>
        If you need help, reply to this email with your order reference.
      </p>
      <p>Isiche Store</p>
    </div>
  `.trim();

  const text = [
    greeting,
    "",
    "Thank you for your purchase from Isiche Store.",
    "",
    `Order reference: ${orderReference}`,
    "",
    "Your items:",
    itemListText,
    "",
    `Download your files: ${downloadUrl}`,
    "",
    `This link expires on ${expiry}, 30 days from the date of this email.`,
    "Keep it private and do not share it.",
    "",
    "If you need help, reply to this email with your order reference.",
    "",
    "Isiche Store",
  ].join("\n");

  return { subject, html, text };
}
