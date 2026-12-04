import { PaymentCallback } from "@/features/payment/components/PaymentCallback";

type PaymentCallbackPageProps = {
  searchParams: Promise<{
    reference?: string | string[];
    trxref?: string | string[];
  }>;
};

export default async function PaymentCallbackPage({
  searchParams,
}: PaymentCallbackPageProps) {
  const params = await searchParams;
  const reference =
    (typeof params.reference === "string" ? params.reference : undefined) ??
    (typeof params.trxref === "string" ? params.trxref : undefined) ??
    "";

  return <PaymentCallback key={reference || "missing"} reference={reference} />;
}
