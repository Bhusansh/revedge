import { STORE_CONTACT } from "@/data/home";

export function formatPriceInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  priceInr: number,
): string {
  const message = [
    `Hello ${STORE_CONTACT.brandName}, I am interested in ${productName}.`,
    `Listed price: ${formatPriceInr(priceInr)}`,
    "Please confirm availability and delivery details.",
  ].join("\n");

  return buildWhatsAppEnquiryUrl(message);
}
