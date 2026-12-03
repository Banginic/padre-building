import { CartItem } from "@/stores/useCartStore";

export const createWhatsAppMessage = (orders: CartItem[]) => {
  const items = orders
    .map(
      (item, index) =>
        `${index + 1}. ${item.name}\n   Quantity: ${item.quantity}\n   Price: ${item.price.toLocaleString()} XAF`,
    )
    .join("\n\n");

  const total = orders.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const websiteUrl = process.env.NEXT_PUBLIC_BASE_URL!;

  return `Bonjour !, s’il vous plaît, je voudrais acheter:

${items}

Total: ${total.toLocaleString()} XAF

${websiteUrl}

Merci.`;
};
