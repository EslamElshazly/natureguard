// Mock checkout page. Development and demo only: no card details, no real money.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MockCheckout } from "@/components/checkout/mock-checkout";
import { ApiError, apiFetch, type ApiPayment } from "@/lib/api";
import { getAccessToken } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Checkout" };

type Props = { params: Promise<{ paymentId: string }> };

export default async function MockCheckoutPage({ params }: Props) {
  const { paymentId } = await params;
  const token = await getAccessToken();
  type Loaded = { payment: ApiPayment; eventTitle: string; holdExpiresAt: string | null };
  let loaded: Loaded;
  try {
    ({ data: loaded } = await apiFetch<Loaded>(`/payments/${encodeURIComponent(paymentId)}`, { token }));
  } catch (error) {
    if (error instanceof ApiError && (error.code === "RESOURCE_NOT_FOUND" || error.code === "VALIDATION_ERROR")) notFound();
    throw error;
  }

  return (
    <div className="mx-auto max-w-lg px-4 pb-16 pt-28">
      <MockCheckout payment={loaded.payment} eventTitle={loaded.eventTitle} holdExpiresAt={loaded.holdExpiresAt} />
    </div>
  );
}
