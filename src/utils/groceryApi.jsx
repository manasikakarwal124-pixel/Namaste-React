const RAW = {
  fruits: { label: "Fruits & Veg", emoji: "🥬", tint: "#dff3d4", items: [
    ["Bananas", "🍌", 49, "6 pcs"], ["Apples", "🍎", 180, "1 kg"], ["Tomatoes", "🍅", 32, "500 g"],
    ["Onions", "🧅", 40, "1 kg"], ["Potatoes", "🥔", 38, "1 kg"], ["Carrots", "🥕", 45, "500 g"],
    ["Broccoli", "🥦", 79, "1 pc"],
  ] },
  dairy: { label: "Dairy & Eggs", emoji: "🥛", tint: "#e3effb", items: [
    ["Milk", "🥛", 33, "500 ml"], ["Eggs", "🥚", 84, "12 pcs"], ["Paneer", "🧀", 95, "200 g"],
    ["Butter", "🧈", 58, "100 g"], ["Curd", "🥣", 42, "400 g"], ["Cheese Slices", "🧀", 140, "200 g"],
    ["Ice Cream", "🍨", 120, "500 ml"],
  ] },
  snacks: { label: "Snacks", emoji: "🍿", tint: "#fdebc8", items: [
    ["Potato Chips", "🍟", 20, "50 g"], ["Popcorn", "🍿", 50, "90 g"], ["Biscuits", "🍪", 30, "120 g"],
    ["Chocolate", "🍫", 80, "100 g"], ["Namkeen", "🥨", 55, "200 g"], ["Peanuts", "🥜", 65, "200 g"],
    ["Instant Noodles", "🍜", 14, "70 g"],
  ] },
  drinks: { label: "Beverages", emoji: "🥤", tint: "#fbdcd5", items: [
    ["Cola", "🥤", 40, "750 ml"], ["Orange Juice", "🧃", 120, "1 L"], ["Tea", "☕", 140, "250 g"],
    ["Coffee", "☕", 210, "100 g"], ["Coconut Water", "🥥", 45, "200 ml"], ["Green Tea", "🍵", 180, "25 bags"],
    ["Lemonade", "🍋", 35, "250 ml"],
  ] },
  staples: { label: "Atta, Rice & Dal", emoji: "🌾", tint: "#f3e6c4", items: [
    ["Atta", "🌾", 285, "5 kg"], ["Basmati Rice", "🍚", 130, "1 kg"], ["Toor Dal", "🫘", 165, "1 kg"],
    ["Sugar", "🍬", 48, "1 kg"], ["Salt", "🧂", 28, "1 kg"], ["Cooking Oil", "🫒", 165, "1 L"],
    ["Honey", "🍯", 175, "250 g"],
  ] },
  bakery: { label: "Bakery", emoji: "🍞", tint: "#f7dfc6", items: [
    ["Bread", "🍞", 45, "400 g"], ["Croissant", "🥐", 60, "2 pcs"], ["Bagels", "🥯", 70, "4 pcs"],
    ["Chocolate Cake", "🍰", 250, "500 g"], ["Donuts", "🍩", 50, "2 pcs"], ["Pav", "🥖", 30, "6 pcs"],
    ["Muffins", "🧁", 90, "2 pcs"],
  ] },
  personal: { label: "Personal Care", emoji: "🧴", tint: "#ead9f3", items: [
    ["Shampoo", "🧴", 180, "340 ml"], ["Soap", "🧼", 120, "4 pcs"], ["Toothpaste", "🪥", 95, "150 g"],
    ["Hand Wash", "🫧", 99, "250 ml"], ["Face Wash", "🧖", 210, "100 ml"], ["Tissues", "🧻", 70, "100 pulls"],
    ["Sunscreen", "☀️", 320, "50 g"],
  ] },
  cleaning: { label: "Cleaning", emoji: "🧹", tint: "#d5f0ee", items: [
    ["Detergent", "🧺", 220, "1 kg"], ["Dishwash Liquid", "🍽️", 110, "500 ml"], ["Floor Cleaner", "🪣", 165, "1 L"],
    ["Garbage Bags", "🗑️", 90, "30 pcs"], ["Sponges", "🧽", 60, "3 pcs"], ["Broom", "🧹", 120, "1 pc"],
    ["Air Freshener", "🌸", 175, "250 ml"],
  ] },
};

export const CATEGORIES = [
  { id: "all", label: "All", emoji: "✨" },
  ...Object.entries(RAW).map(([id, c]) => ({ id, label: c.label, emoji: c.emoji })),
];

const CATALOG = Object.entries(RAW).flatMap(([cat, c]) =>
  c.items.map(([name, emoji, price, unit], i) => ({
    id: `${cat}-${i}`,
    name,
    emoji,
    price,
    unit,
    category: cat,
    categoryLabel: c.label,
    tint: c.tint,
    mrp: i % 3 === 0 ? Math.round(price * 1.18) : price,
    mins: 8 + ((i * 3) % 7),
  }))
);

const posOf = (p) => Number(p.id.split("-")[1]);

export const fetchGroceries = ({ category = "all", query = "", offset = 0, limit = 12 } = {}) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const q = query.trim().toLowerCase();

      let list =
        category === "all"
          ? [...CATALOG].sort((a, b) => posOf(a) - posOf(b))
          : CATALOG.filter((p) => p.category === category);

      if (q) {
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q)
        );
      }

      const items = list.slice(offset, offset + limit);
      const nextOffset = offset + limit < list.length ? offset + limit : null;

      resolve({ items, nextOffset, total: list.length });
    }, 450);
  });