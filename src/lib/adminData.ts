import { products } from "./products";

export interface AdminOrder {
  id: string;
  orderNumber: string;
  customer: string;
  email: string;
  date: string; // ISO
  items: { name: string; brand: string; ml: number; qty: number; price: number }[];
  total: number;
  payment: "Paid" | "Pending" | "Refunded";
  status: "New" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
}

const customers = [
  ["Khalid Al Rashid", "khalid.r@example.com"],
  ["Elena Vasquez", "elena.v@example.com"],
  ["James Rutherford", "j.rutherford@example.com"],
  ["Fatima Al Zaabi", "fatima.az@example.com"],
  ["Omar Haddad", "omar.h@example.com"],
  ["Sophie Laurent", "s.laurent@example.com"],
  ["Yusuf Khan", "yusuf.k@example.com"],
  ["Amira Nasser", "amira.n@example.com"],
  ["Daniel Osei", "d.osei@example.com"],
  ["Layla Mansour", "layla.m@example.com"],
  ["Viktor Petrov", "v.petrov@example.com"],
  ["Noor Al Suwaidi", "noor.as@example.com"],
] as const;

const statuses: AdminOrder["status"][] = [
  "New",
  "New",
  "Processing",
  "Processing",
  "Shipped",
  "Shipped",
  "Delivered",
  "Delivered",
  "Delivered",
  "Cancelled",
];

// Deterministic pseudo-random so the sample data is stable across reloads
function seeded(n: number) {
  const x = Math.sin(n * 999) * 10000;
  return x - Math.floor(x);
}

export function generateOrders(count = 28): AdminOrder[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const r = seeded(i + 1);
    const customer = customers[i % customers.length];
    const daysAgo = Math.floor(r * 30);
    const itemCount = 1 + Math.floor(seeded(i + 50) * 2.4);
    const items = Array.from({ length: itemCount }, (_, j) => {
      const p = products[Math.floor(seeded(i * 7 + j + 3) * products.length)];
      const size = p.sizes[0];
      return {
        name: p.name,
        brand: p.brand,
        ml: size.ml,
        qty: 1 + (seeded(i + j + 9) > 0.82 ? 1 : 0),
        price: size.price,
      };
    });
    const total = items.reduce((s, it) => s + it.price * it.qty, 0);
    const status = statuses[Math.floor(seeded(i + 21) * statuses.length)];
    return {
      id: `ord-${i + 1}`,
      orderNumber: `DG-${(94120 + i * 7).toString(36).toUpperCase()}`,
      customer: customer[0],
      email: customer[1],
      date: new Date(now - daysAgo * 86400000 - r * 40000000).toISOString(),
      items,
      total,
      payment: (status === "Cancelled"
        ? "Refunded"
        : r > 0.12
          ? "Paid"
          : "Pending") as AdminOrder["payment"],
      status,
    };
  }).sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

/** Revenue per day for the last `days` days, derived from the mock orders. */
export function revenueSeries(orders: AdminOrder[], days = 14) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Array.from({ length: days }, (_, i) => {
    const day = new Date(now.getTime() - (days - 1 - i) * 86400000);
    const next = new Date(day.getTime() + 86400000);
    const total = orders
      .filter((o) => {
        const d = new Date(o.date);
        return d >= day && d < next && o.status !== "Cancelled";
      })
      .reduce((s, o) => s + o.total, 0);
    return {
      label: day.toLocaleDateString("en-AE", { day: "numeric", month: "short" }),
      value: total,
    };
  });
}
