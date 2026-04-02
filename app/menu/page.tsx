/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Utensils,
  ChevronDown,
  Search,
  X,
  Soup,
  Fish,
  Star,
  Wine,
  CakeSlice,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Send,
  Loader2,
  CheckCircle,
  TableProperties,
} from "lucide-react";
import { useSearchParams } from "next/navigation";

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: string;
  priceValue: number | null;
  category: string;
  isSpecial?: boolean;
  image: string;
};

type CartItem = MenuItem & { qty: number };

const allMenuItems: MenuItem[] = [
  {
    id: 1,
    name: "Grilled Lobster",
    description:
      "Freshly caught lobster grilled to perfection with rich garlic butter and herbs.",
    price: "LKR 5,200",
    priceValue: 5200,
    category: "specials",
    isSpecial: true,
    image: "/images/food/crab.jpg",
  },
  {
    id: 6,
    name: "Catch of the Day",
    description:
      "Chef's handpicked fresh ocean selection, prepared in your preferred style.",
    price: "Market Price",
    priceValue: null,
    category: "specials",
    isSpecial: true,
    image: "/images/food/crab.jpg",
  },
  {
    id: 13,
    name: "Black Pepper Crab",
    description:
      "Whole crab tossed in our signature bold black pepper sauce — a house classic.",
    price: "LKR 4,500",
    priceValue: 4500,
    category: "specials",
    image: "/images/food/crab.jpg",
  },
  {
    id: 2,
    name: "Crispy Devilled Prawns",
    description:
      "Tender prawns in a spicy chili garlic batter, tossed with onions and peppers.",
    price: "LKR 1,800",
    priceValue: 1800,
    category: "appetizers",
    isSpecial: true,
    image: "/images/food/crab.jpg",
  },
  {
    id: 7,
    name: "Seared Scallops",
    description:
      "Pan-seared scallops served with a velvety coconut cream sauce and lime zest.",
    price: "LKR 2,200",
    priceValue: 2200,
    category: "appetizers",
    image: "/images/food/crab.jpg",
  },
  {
    id: 8,
    name: "Mutton Rolls",
    description:
      "Flaky deep-fried pastry rolls filled with spiced minced mutton — a Sri Lankan favourite.",
    price: "LKR 1,200",
    priceValue: 1200,
    category: "appetizers",
    image: "/images/food/crab.jpg",
  },
  {
    id: 9,
    name: "Calamari Rings",
    description:
      "Golden-fried calamari rings served with house lemon aioli dipping sauce.",
    price: "LKR 1,500",
    priceValue: 1500,
    category: "appetizers",
    image: "/images/food/crab.jpg",
  },
  {
    id: 3,
    name: "Pan-Seared Seabass",
    description:
      "Local seabass fillet seared to a golden crust, paired with fresh pol sambol.",
    price: "LKR 3,500",
    priceValue: 3500,
    category: "mains",
    image: "/images/food/crab.jpg",
  },
  {
    id: 10,
    name: "Coconut Crab Curry",
    description:
      "Whole crab slow-cooked in a rich, aromatic Sri Lankan coconut milk curry.",
    price: "LKR 3,800",
    priceValue: 3800,
    category: "mains",
    image: "/images/food/crab.jpg",
  },
  {
    id: 11,
    name: "Tiger Prawns Thermidor",
    description:
      "Jumbo tiger prawns baked in a creamy cheese and white wine thermidor sauce.",
    price: "LKR 3,900",
    priceValue: 3900,
    category: "mains",
    image: "/images/food/crab.jpg",
  },
  {
    id: 12,
    name: "Beef Rendang",
    description:
      "Slow-braised beef in a caramelised coconut and lemongrass rendang sauce.",
    price: "LKR 3,200",
    priceValue: 3200,
    category: "mains",
    image: "/images/food/crab.jpg",
  },
  {
    id: 4,
    name: "Passionfruit Mojito",
    description:
      "Fresh mint, crushed lime, and vibrant passionfruit — a tropical escape in a glass.",
    price: "LKR 1,600",
    priceValue: 1600,
    category: "drinks",
    image: "/images/food/crab.jpg",
  },
  {
    id: 14,
    name: "Arrack Sour",
    description:
      "Ceylon arrack shaken with fresh lime juice and a hint of honey — smooth and bold.",
    price: "LKR 1,800",
    priceValue: 1800,
    category: "drinks",
    image: "/images/food/crab.jpg",
  },
  {
    id: 15,
    name: "King Coconut",
    description:
      "Served straight from the shell — Sri Lanka's most refreshing natural drink.",
    price: "LKR 900",
    priceValue: 900,
    category: "drinks",
    image: "/images/food/crab.jpg",
  },
  {
    id: 5,
    name: "Coconut Pannacotta",
    description:
      "Silky coconut milk pannacotta drizzled with authentic kithul treacle caramel.",
    price: "LKR 1,400",
    priceValue: 1400,
    category: "desserts",
    image: "/images/food/crab.jpg",
  },
  {
    id: 16,
    name: "Chocolate Fondant",
    description:
      "Warm dark chocolate fondant with a molten lava center — served with vanilla ice cream.",
    price: "LKR 1,600",
    priceValue: 1600,
    category: "desserts",
    isSpecial: true,
    image: "/images/food/crab.jpg",
  },
  {
    id: 17,
    name: "Watalappan",
    description:
      "Sri Lanka's beloved steamed coconut custard pudding, spiced with cardamom and jaggery.",
    price: "LKR 1,200",
    priceValue: 1200,
    category: "desserts",
    image: "/images/food/crab.jpg",
  },
];

const categories = [
  { id: "featured", label: "All", icon: <Utensils size={18} /> },
  { id: "appetizers", label: "Starters", icon: <Soup size={18} /> },
  { id: "mains", label: "Mains", icon: <Fish size={18} /> },
  {
    id: "specials",
    label: "Specials",
    icon: <Star size={18} fill="currentColor" />,
  },
  { id: "drinks", label: "Drinks", icon: <Wine size={18} /> },
  { id: "desserts", label: "Desserts", icon: <CakeSlice size={18} /> },
];

// shared gold value used everywhere via inline style — works even if Tailwind
// doesn't resolve the CSS var on the first paint
const GOLD = "var(--gold, #c9a84c)";

// ─── Food Image ───────────────────────────────────────────────────────────────

function FoodImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-900 ${className}`}
      >
        <Utensils style={{ color: GOLD, opacity: 0.3 }} size={32} />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}

// ─── Cart Panel ───────────────────────────────────────────────────────────────

function CartPanel({
  cart,
  onClose,
  onUpdateQty,
  onRemove,
}: {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}) {
  const [tableNumber, setTableNumber] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const calculableItems = cart.filter((i) => i.priceValue !== null);
  const marketItems = cart.filter((i) => i.priceValue === null);
  const subtotal = calculableItems.reduce(
    (acc, i) => acc + i.priceValue! * i.qty,
    0,
  );

  const now = new Date();
  const dateTimeStr = now.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  /*const handlePlaceOrder = async () => {
    if (!tableNumber.trim()) {
      alert("Please enter your table number.");
      return;
    }
    if (cart.length === 0) return;
    setStatus("sending");

    const itemRows = cart
      .map(
        (item) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;">${item.name}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:center;">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:center;">${item.qty}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:right;">${item.price}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:right;">${item.priceValue !== null ? `LKR ${(item.priceValue * item.qty).toLocaleString()}` : "Market Price"}</td>
      </tr>
    `,
      )
      .join("");

    const orderTable = `
      <table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:14px;color:#e0e0e0;background:#1a1a1a;">
        <thead>
          <tr style="background:#b8962e;color:#000;">
            <th style="padding:10px 12px;text-align:left;">Item</th>
            <th style="padding:10px 12px;text-align:center;">Category</th>
            <th style="padding:10px 12px;text-align:center;">Qty</th>
            <th style="padding:10px 12px;text-align:right;">Unit Price</th>
            <th style="padding:10px 12px;text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
        <tfoot>
          <tr style="background:#111;">
            <td colspan="4" style="padding:10px 12px;text-align:right;font-weight:bold;color:#b8962e;">Subtotal (excl. market items)</td>
            <td style="padding:10px 12px;text-align:right;font-weight:bold;color:#b8962e;">LKR ${subtotal.toLocaleString()}</td>
          </tr>
          ${marketItems.length > 0 ? `<tr style="background:#111;"><td colspan="5" style="padding:6px 12px;color:#888;font-size:12px;">* ${marketItems.map((i) => i.name).join(", ")} — priced at market rate by staff.</td></tr>` : ""}
        </tfoot>
      </table>
    `;

    const orderText = cart
      .map(
        (i) =>
          `${i.name} (${i.category}) x${i.qty} — ${i.priceValue !== null ? `LKR ${(i.priceValue * i.qty).toLocaleString()}` : "Market Price"}`,
      )
      .join("\n");

    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          table_number: tableNumber,
          date_time: dateTimeStr,
          order_table: orderTable,
          order_text: orderText,
          subtotal: `LKR ${subtotal.toLocaleString()}`,
          item_count: cart.reduce((a, i) => a + i.qty, 0),
          name: `Table ${tableNumber}`,
          experience: `New Order — Table ${tableNumber}`,
          email: "order@lacascade.lk",
          phone: "-",
          checkIn: dateTimeStr,
          checkOut: "-",
          guests: cart.reduce((a, i) => a + i.qty, 0),
          notes: orderText,
          time: dateTimeStr,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      setStatus("success");
    } catch (err) {
      console.error("EmailJS order error:", err);
      setStatus("error");
    }
  };*/

  // ─── menu page eke CartPanel component eke handlePlaceOrder function replace karanna ───

  const handlePlaceOrder = async () => {
    if (!tableNumber.trim()) {
      alert("Please enter your table number.");
      return;
    }
    if (cart.length === 0) return;
    setStatus("sending");

    const now = new Date();
    const dateTimeStr = now.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const calculableItems = cart.filter((i) => i.priceValue !== null);
    const marketItems = cart.filter((i) => i.priceValue === null);
    const subtotal = calculableItems.reduce(
      (acc, i) => acc + i.priceValue! * i.qty,
      0,
    );

    // HTML table — email template eke render wenna
    const itemRows = cart
      .map(
        (item) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;color:#ccc;font-family:sans-serif;">${item.name}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:center;color:#ccc;font-family:sans-serif;">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:center;color:#ccc;font-family:sans-serif;">${item.qty}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:right;color:#ccc;font-family:sans-serif;">${item.price}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #2a2a2a;text-align:right;color:#C4A456;font-family:sans-serif;">${item.priceValue !== null ? `LKR ${(item.priceValue * item.qty).toLocaleString()}` : "Market Price"}</td>
      </tr>`,
      )
      .join("");

    const order_table = `
    <table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:14px;background:#1a1a1a;">
      <thead>
        <tr style="background:#b8962e;">
          <th style="padding:10px 12px;text-align:left;color:#000;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Item</th>
          <th style="padding:10px 12px;text-align:center;color:#000;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Category</th>
          <th style="padding:10px 12px;text-align:center;color:#000;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Qty</th>
          <th style="padding:10px 12px;text-align:right;color:#000;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Unit price</th>
          <th style="padding:10px 12px;text-align:right;color:#000;font-size:11px;letter-spacing:1px;text-transform:uppercase;">Total</th>
        </tr>
      </thead>
      <tbody>${itemRows}</tbody>
      <tfoot>
        <tr style="background:#0d0d0d;">
          <td colspan="4" style="padding:10px 12px;text-align:right;font-weight:600;color:#C4A456;font-family:sans-serif;">Subtotal (excl. market items)</td>
          <td style="padding:10px 12px;text-align:right;font-weight:600;color:#C4A456;font-family:sans-serif;">LKR ${subtotal.toLocaleString()}</td>
        </tr>
        ${
          marketItems.length > 0
            ? `<tr style="background:#0d0d0d;"><td colspan="5" style="padding:6px 12px;color:#666;font-size:12px;font-family:sans-serif;">* ${marketItems.map((i) => i.name).join(", ")} — priced at market rate by staff.</td></tr>`
            : ""
        }
      </tfoot>
    </table>`;

    const order_text = cart
      .map(
        (i) =>
          `${i.name} (${i.category}) x${i.qty} — ${i.priceValue !== null ? `LKR ${(i.priceValue * i.qty).toLocaleString()}` : "Market Price"}`,
      )
      .join("\n");

    try {
      const res = await fetch("/api/send-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          table_number: tableNumber,
          date_time: dateTimeStr,
          experience: `New Order — Table ${tableNumber}`,
          order_table,
          order_text,
          subtotal: `LKR ${subtotal.toLocaleString()}`,
          item_count: cart.reduce((a, i) => a + i.qty, 0),
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        console.error("Order failed:", data.error);
        setStatus("error");
      }
    } catch (err) {
      console.error("Order send error:", err);
      setStatus("error");
    }
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
      />

      {/* Panel */}
      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col shadow-2xl"
        style={{
          background: "#0D0D0D",
          borderLeft: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}
        >
          <div className="flex items-center gap-3">
            <ShoppingCart size={20} style={{ color: GOLD }} />
            <h2 className="text-lg font-semibold text-white">Your Order</h2>
            {cart.length > 0 && (
              <span
                className="text-xs font-bold rounded-full px-2 py-0.5"
                style={{ background: GOLD, color: "#000" }}
              >
                {cart.reduce((a, i) => a + i.qty, 0)}
              </span>
            )}
          </div>
          {/* ✅ FIX: close button — white X, visible bg */}
          <button
            onClick={onClose}
            className="rounded-full p-2 transition-colors hover:brightness-125"
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            <X size={18} color="#ffffff" />
          </button>
        </div>

        {/* Success state */}
        {status === "success" ? (
          <div className="flex flex-col items-center justify-center flex-1 text-center px-8 py-16">
            <div
              className="rounded-full p-4 mb-6"
              style={{ background: "rgba(201,168,76,0.12)" }}
            >
              <CheckCircle size={48} style={{ color: GOLD }} />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              Order Placed!
            </h3>
            <p className="text-gray-400 mb-2">
              Table <strong className="text-white">{tableNumber}</strong> order
              has been sent.
            </p>
            <p className="text-gray-500 text-sm mb-8">
              Our staff will be with you shortly.
            </p>
            {/* ✅ FIX: gold bg black text */}
            <button
              onClick={onClose}
              className="rounded-full px-8 py-3 text-sm font-bold transition-all hover:brightness-110"
              style={{ background: GOLD, color: "#000" }}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <ShoppingCart
                    size={48}
                    className="mb-4"
                    style={{ color: GOLD, opacity: 0.3 }}
                  />
                  <p className="text-gray-400">Your order is empty.</p>
                  <p className="text-gray-600 text-sm mt-1">
                    Add items from the menu below.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-4 rounded-xl p-4"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <FoodImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <p className="text-sm font-semibold text-white truncate">
                          {item.name}
                        </p>
                        {/* ✅ FIX: trash — light grey, red on hover */}
                        <button
                          onClick={() => onRemove(item.id)}
                          className="flex-shrink-0 transition-colors"
                          style={{ color: "#aaaaaa" }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = "#f87171")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.color = "#aaaaaa")
                          }
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-xs mt-0.5" style={{ color: GOLD }}>
                        {item.price}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        {/* ✅ FIX: qty controls — dark bg, gold border, WHITE −/+ icons */}
                        <div
                          className="flex items-center gap-2 rounded-lg px-2 py-1"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: `1.5px solid ${GOLD}`,
                          }}
                        >
                          <button
                            onClick={() => onUpdateQty(item.id, -1)}
                            style={{ color: "#ffffff" }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.color = GOLD)
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.color = "#ffffff")
                            }
                          >
                            <Minus size={14} />
                          </button>
                          <span
                            className="text-sm font-bold w-5 text-center"
                            style={{ color: "#ffffff" }}
                          >
                            {item.qty}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.id, 1)}
                            style={{ color: GOLD }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.color = "#ffffff")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.color = GOLD)
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span
                          className="text-sm font-semibold"
                          style={{ color: GOLD }}
                        >
                          {item.priceValue !== null
                            ? `LKR ${(item.priceValue * item.qty).toLocaleString()}`
                            : "Market Price"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div
                className="px-6 py-5 space-y-4"
                style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-semibold text-white">
                    LKR {subtotal.toLocaleString()}
                  </span>
                </div>
                {marketItems.length > 0 && (
                  <p className="text-xs text-gray-600">
                    * {marketItems.map((i) => i.name).join(", ")} priced at
                    market rate
                  </p>
                )}

                {/* Table Number Input */}
                <div className="relative">
                  <TableProperties
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: GOLD }}
                  />
                  <input
                    type="text"
                    placeholder="Enter your table number"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none transition-colors"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1.5px solid rgba(201,168,76,0.4)",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor = "#c9a84c")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor =
                        "rgba(201,168,76,0.4)")
                    }
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-xs">
                    Something went wrong. Please call a staff member.
                  </p>
                )}

                {/* ✅ FIX: Place Order — solid gold bg, black text, always visible */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePlaceOrder}
                  disabled={status === "sending" || !tableNumber.trim()}
                  className="w-full flex items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: GOLD, color: "#000" }}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Placing
                      Order…
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Place Order
                    </>
                  )}
                </motion.button>
              </div>
            )}
          </>
        )}
      </motion.div>
    </>
  );
}

// ─── Menu Card ────────────────────────────────────────────────────────────────

function MenuCard({
  item,
  cartQty,
  onAdd,
  onUpdateQty,
}: {
  item: MenuItem;
  cartQty: number;
  onAdd: () => void;
  onUpdateQty: (delta: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl overflow-hidden shadow-lg transition-all group"
      style={{
        background: "rgba(0,0,0,0.65)",
        border: "1.5px solid rgba(201,168,76,0.2)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")
      }
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <FoodImage
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {item.isSpecial && (
          <div
            className="absolute top-3 left-3 flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full"
            style={{ background: GOLD, color: "#000" }}
          >
            <Star size={10} fill="#000" /> Special
          </div>
        )}

        <div
          className="absolute top-3 right-3 backdrop-blur-sm text-sm font-bold px-3 py-1 rounded-full"
          style={{
            background: "rgba(0,0,0,0.72)",
            border: "1px solid rgba(201,168,76,0.4)",
            color: GOLD,
          }}
        >
          {item.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-white leading-snug">
              {item.name}
            </h3>

            <button
              onClick={() => setExpanded((v) => !v)}
              className="flex items-center gap-1 text-xs mt-1 transition-colors"
              style={{ color: "#888888" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = GOLD)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888888")}
            >
              {expanded ? "Less" : "Details"}
              <ChevronDown
                size={12}
                className={`transition-transform ${expanded ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-gray-400 text-xs leading-relaxed mt-2"
                >
                  {item.description}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Add / Qty controls */}
          <div className="flex-shrink-0">
            {cartQty === 0 ? (
              // ✅ FIX: Add button — solid gold bg, bold black text
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={onAdd}
                className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full transition-all hover:brightness-110"
                style={{ background: GOLD, color: "#000" }}
              >
                <Plus size={14} /> Add
              </motion.button>
            ) : (
              // ✅ FIX: qty control — dark bg, gold border, WHITE icons
              <div
                className="flex items-center gap-2 rounded-full px-2 py-1.5"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: `1.5px solid ${GOLD}`,
                }}
              >
                <button
                  onClick={() => onUpdateQty(-1)}
                  style={{ color: "#ffffff" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = GOLD)}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#ffffff")
                  }
                >
                  <Minus size={14} />
                </button>
                <span
                  className="text-sm font-bold w-5 text-center"
                  style={{ color: "#ffffff" }}
                >
                  {cartQty}
                </span>
                <button
                  onClick={() => onUpdateQty(1)}
                  style={{ color: GOLD }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#ffffff")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = GOLD)}
                >
                  <Plus size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Menu Content ────────────────────────────────────────────────────────

function MenuContent() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState(
    categoryFromUrl || "featured",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (categoryFromUrl) setActiveCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  const filteredItems = allMenuItems
    .filter((item) =>
      activeCategory === "featured" ? true : item.category === activeCategory,
    )
    .filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  const cartCount = cart.reduce((a, i) => a + i.qty, 0);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing)
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i,
        );
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <main className="bg-black min-h-screen py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <h1
          className="mt-20 text-5xl md:text-7xl font-heading text-center mb-10 md:mb-12 tracking-wide"
          style={{ color: GOLD }}
        >
          LaCascade Menu
        </h1>

        {/* ✅ FIX: Category Tabs — gold border + gold text inactive, gold bg + black text active */}
        <div className="mb-8 flex justify-center overflow-x-auto pb-3 scrollbar-hide">
          <div className="flex space-x-2.5 md:space-x-3 min-w-max">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2.5 md:py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 whitespace-nowrap"
                style={
                  activeCategory === cat.id
                    ? {
                        background: GOLD,
                        color: "#000000",
                        border: "1.5px solid transparent",
                      }
                    : {
                        background: "transparent",
                        color: GOLD,
                        border: `1.5px solid ${GOLD}`,
                      }
                }
              >
                {cat.icon}
                {cat.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5"
              style={{ color: GOLD }}
            />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-4 rounded-2xl text-white placeholder-gray-500 focus:outline-none transition-all"
              style={{
                background: "rgba(0,0,0,0.6)",
                border: "1.5px solid rgba(201,168,76,0.35)",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#c9a84c")}
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)")
              }
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: GOLD }}
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Category Title + Count */}
        <div className="text-center mb-8">
          <h2
            className="text-3xl md:text-4xl font-heading"
            style={{ color: GOLD }}
          >
            {categories.find((c) => c.id === activeCategory)?.label ||
              "All Dishes"}
          </h2>
          <p className="mt-1.5 text-sm text-gray-500">
            {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => {
                const cartItem = cart.find((i) => i.id === item.id);
                return (
                  <MenuCard
                    key={item.id}
                    item={item}
                    cartQty={cartItem?.qty ?? 0}
                    onAdd={() => addToCart(item)}
                    onUpdateQty={(delta) => updateQty(item.id, delta)}
                  />
                );
              })
            ) : (
              <div className="col-span-full text-center py-20">
                <Utensils
                  className="mx-auto mb-4"
                  style={{ color: GOLD, opacity: 0.3 }}
                  size={56}
                />
                <p className="text-gray-500 text-lg">No dishes found.</p>
              </div>
            )}
          </div>
        </AnimatePresence>
      </div>

      {/* ✅ FIX: Floating Cart Button — solid gold, black text & icon */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            onClick={() => setCartOpen(true)}
            className="fixed bottom-8 right-6 z-30 flex items-center gap-3 font-bold rounded-full px-6 py-4 transition-all hover:brightness-110"
            style={{
              background: GOLD,
              color: "#000000",
              boxShadow: "0 6px 28px rgba(201,168,76,0.45)",
            }}
          >
            <ShoppingCart size={20} color="#000000" />
            <span style={{ color: "#000000" }}>View Order</span>
            <span
              className="text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
              style={{ background: "#000000", color: GOLD }}
            >
              {cartCount}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cart Panel */}
      <AnimatePresence>
        {cartOpen && (
          <CartPanel
            cart={cart}
            onClose={() => setCartOpen(false)}
            onUpdateQty={updateQty}
            onRemove={removeFromCart}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black flex items-center justify-center">
          <p className="text-2xl" style={{ color: GOLD }}>
            Loading menu…
          </p>
        </div>
      }
    >
      <MenuContent />
    </Suspense>
  );
}
