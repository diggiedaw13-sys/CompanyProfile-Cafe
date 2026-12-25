export type MenuCategory = "Semua" | "Espresso" | "Manual Brew" | "Non-Coffee" | "Pastry";

export interface NavItem {
  label: string;
  href: string;
}

export interface CategoryShowcaseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  menuFilter: Exclude<MenuCategory, "Semua">;
}

export interface StoryMetric {
  value: string;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "Semua">;
  price: number;
  notes: string;
  image: string;
  badge?: "Best Seller" | "House Favorite";
  isDrink: boolean;
  defaultTemp?: "Ice" | "Hot";
}

export interface CartItemOptions {
  temp: "Ice" | "Hot" | "Hangatkan";
  lessSugar: boolean;
  oatMilk: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  options: CartItemOptions;
}

export interface SpaceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  capacity: string;
  image: string;
}

export interface ReservationFormState {
  name: string;
  date: string;
  time: string;
  guests: string;
  area: "Indoor Work Lounge" | "Slow Bar Counter" | "Tropical Courtyard";
  notes: string;
}

export const WHATSAPP_NUMBER = "6281234567890";
export const OAT_MILK_SURCHARGE = 8000;

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Kategori", href: "#kategori" },
  { label: "Menu", href: "#menu" },
  { label: "Cerita Kami", href: "#cerita" },
  { label: "Ruang", href: "#ruang" },
  { label: "Lokasi", href: "#lokasi" },
];

export const CATEGORY_SHOWCASE: CategoryShowcaseItem[] = [
  {
    id: "01",
    title: "Espresso Based",
    description:
      "Double ristretto dengan tekstur velvety dan house blend karakter cokelat-karamel.",
    image: "/images/cat-espresso.webp",
    menuFilter: "Espresso",
  },
  {
    id: "02",
    title: "Manual Brew",
    description:
      "Seduhan V60 & Kalita menggunakan biji single origin Gayo, Puntang, hingga Flores.",
    image: "/images/cat-manual.webp",
    menuFilter: "Manual Brew",
  },
  {
    id: "03",
    title: "Signature Non-Coffee",
    description:
      "Uji Matcha seremonial, cokelat single origin, dan mocktail botani segar.",
    image: "/images/cat-noncoffee.webp",
    menuFilter: "Non-Coffee",
  },
  {
    id: "04",
    title: "Artisan Pastry",
    description:
      "Croissant butter Prancis dan kouign-amann dipanggang segar setiap pagi.",
    image: "/images/cat-pastry.webp",
    menuFilter: "Pastry",
  },
];

export const STORY_METRICS: StoryMetric[] = [
  { value: "1.600+", label: "mdpl Elevasi Kebun" },
  { value: "14+", label: "Varian Biji Lokal" },
  { value: "45+", label: "Kapasitas Kursi WFC" },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  "Semua",
  "Espresso",
  "Manual Brew",
  "Non-Coffee",
  "Pastry",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "kala-signature-aren",
    name: "Es Kopi Susu Kala",
    category: "Espresso",
    price: 36000,
    notes: "Gula Aren Organik, Roasted Hazelnut, Oat Milk Ready",
    image: "/images/menu-kala-signature.webp",
    badge: "Best Seller",
    isDrink: true,
    defaultTemp: "Ice",
  },
  {
    id: "melbourne-magic",
    name: "Kala House Magic",
    category: "Espresso",
    price: 38000,
    notes: "Double Ristretto, Dark Chocolate, Velvety Microfoam",
    image: "/images/menu-magic.webp",
    badge: "House Favorite",
    isDrink: true,
    defaultTemp: "Hot",
  },
  {
    id: "aceh-gayo-v60",
    name: "Aceh Gayo Pantan Musara",
    category: "Manual Brew",
    price: 42000,
    notes: "V60 Pour Over · Red Plum, Brown Sugar, Clean Finish",
    image: "/images/menu-gayo-v60.webp",
    badge: "Best Seller",
    isDrink: true,
    defaultTemp: "Hot",
  },
  {
    id: "puntang-kalita",
    name: "Gunung Puntang Japanese",
    category: "Manual Brew",
    price: 44000,
    notes: "Kalita Wave Iced · Jasmine Floral, White Peach, Crisp",
    image: "/images/menu-puntang-kalita.webp",
    badge: "House Favorite",
    isDrink: true,
    defaultTemp: "Ice",
  },
  {
    id: "ceremonial-uji-matcha",
    name: "Ceremonial Uji Matcha",
    category: "Non-Coffee",
    price: 44000,
    notes: "First Harvest Kyoto, Umami Creamy, Oat Milk Ready",
    image: "/images/menu-uji-matcha.webp",
    badge: "Best Seller",
    isDrink: true,
    defaultTemp: "Ice",
  },
  {
    id: "aceh-single-origin-choco",
    name: "Aceh 70% Single Origin Cacao",
    category: "Non-Coffee",
    price: 38000,
    notes: "Artisan Dark Cacao, Hint of Vanilla, Rich & Silky",
    image: "/images/menu-single-origin-choco.webp",
    isDrink: true,
    defaultTemp: "Hot",
  },
  {
    id: "french-butter-croissant",
    name: "French Butter Croissant",
    category: "Pastry",
    price: 34000,
    notes: "AOP French Butter, 27 Lapis Renyah, Panggang Pagi",
    image: "/images/menu-butter-croissant.webp",
    badge: "Best Seller",
    isDrink: false,
  },
  {
    id: "caramelized-kouign-amann",
    name: "Caramelized Kouign-Amann",
    category: "Pastry",
    price: 38000,
    notes: "Kerak Karamel Sea Salt, Mentega Lembut, Aroma Vanila",
    image: "/images/menu-kouign-amann.webp",
    badge: "House Favorite",
    isDrink: false,
  },
];

export const SPACES: SpaceItem[] = [
  {
    id: "indoor",
    number: "01",
    title: "Indoor Work Lounge",
    description: "AC sejuk, meja luas, dan colokan di setiap sudut.",
    capacity: "24 Kursi · WFC Friendly",
    image: "/images/space-indoor.webp",
  },
  {
    id: "slow-bar",
    number: "02",
    title: "Slow Bar Counter",
    description: "Interaksi langsung dengan barista di bar manual brew.",
    capacity: "8 Kursi · Tasting Bar",
    image: "/images/space-bar.webp",
  },
  {
    id: "courtyard",
    number: "03",
    title: "Tropical Courtyard",
    description: "Area semi-outdoor rindang untuk santai sore.",
    capacity: "16 Kursi · Semi-Outdoor",
    image: "/images/space-outdoor.webp",
  },
];

export function formatIDR(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function getCartItemUnitPrice(cartItem: CartItem): number {
  return (
    cartItem.item.price +
    (cartItem.item.isDrink && cartItem.options.oatMilk ? OAT_MILK_SURCHARGE : 0)
  );
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  customerName: string,
  notes: string
): string {
  const lines: string[] = [
    "Halo KALA ROASTERY, saya ingin memesan menu berikut:",
    "",
  ];

  let total = 0;

  items.forEach((entry, index) => {
    const unitPrice = getCartItemUnitPrice(entry);
    const lineTotal = unitPrice * entry.quantity;
    total += lineTotal;

    const modifiers: string[] = [];
    if (entry.item.isDrink) {
      modifiers.push(entry.options.temp);
      if (entry.options.lessSugar) modifiers.push("Less Sugar");
      if (entry.options.oatMilk) modifiers.push("Oat Milk (+8k)");
    } else if (entry.options.temp === "Hangatkan") {
      modifiers.push("Dihangatkan");
    }

    const modText = modifiers.length > 0 ? ` (${modifiers.join(", ")})` : "";
    lines.push(
      `${index + 1}. ${entry.item.name}${modText} x${entry.quantity} — ${formatIDR(lineTotal)}`
    );
  });

  lines.push("");
  lines.push(`*Total Estimasi: ${formatIDR(total)}*`);

  if (customerName.trim()) {
    lines.push(`Atas Nama: ${customerName.trim()}`);
  }
  if (notes.trim()) {
    lines.push(`Catatan: ${notes.trim()}`);
  }

  lines.push("");
  lines.push("Terima kasih, mohon konfirmasi ketersediaan pesanan.");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildWhatsAppReservationUrl(form: ReservationFormState): string {
  const lines = [
    "Halo KALA ROASTERY, saya ingin melakukan reservasi meja:",
    "",
    `• Nama: ${form.name.trim() || "-"}`,
    `• Tanggal: ${form.date || "-"}`,
    `• Jam Kedatangan: ${form.time} WIB`,
    `• Jumlah Orang: ${form.guests}`,
    `• Pilihan Area: ${form.area}`,
  ];

  if (form.notes.trim()) {
    lines.push(`• Catatan: ${form.notes.trim()}`);
  }

  lines.push("");
  lines.push("Mohon konfirmasi ketersediaan mejanya. Terima kasih!");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
