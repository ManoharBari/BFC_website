"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Check,
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  X,
  Plus,
  Minus,
  ArrowRight,
  Package,
} from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/bfc/site";
import { images } from "@/lib/bfc-data";

interface Product {
  id: string;
  name: string;
  category: "Fight Wear" | "Rashguards" | "Hoodies" | "Headwear & Gear";
  price: number;
  currency: string;
  image: string;
  badge?: string;
  description: string;
  sizes: string[];
}

interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export function ShopClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [checkoutNotice, setCheckoutNotice] = useState<boolean>(false);

  const products: Product[] = [
    {
      id: "fight-tee-2026",
      name: "BFC 2026 Official Fight Tee",
      category: "Fight Wear",
      price: 890,
      currency: "Rs",
      image: images.newsImage1,
      badge: "Official Walkout",
      description: "Heavyweight 240 GSM combed cotton. Athletic tailored cut with oversized BFC back graphic.",
      sizes: ["S", "M", "L", "XL", "XXL"],
    },
    {
      id: "pro-rashguard",
      name: "BFC Pro Compression Rashguard",
      category: "Rashguards",
      price: 1650,
      currency: "Rs",
      image: images.trainingImage,
      badge: "IBJJF / MBJJF Legal",
      description: "Sublimated graphics that never peel. Anti-slip silicone waistband with 4-way stretch fabric.",
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "combat-shorts",
      name: "BFC Hybrid Fight Shorts",
      category: "Fight Wear",
      price: 1450,
      currency: "Rs",
      image: images.actionImage,
      badge: "Best Seller",
      description: "Ultra-light ripstop shell with high side slits for unrestricted kicks and ground mobility.",
      sizes: ["30", "32", "34", "36"],
    },
    {
      id: "arena-hoodie",
      name: "BFC Heavyweight Arena Hoodie",
      category: "Hoodies",
      price: 1990,
      currency: "Rs",
      image: images.heroImage,
      badge: "Premium Warmth",
      description: "380 GSM fleece hoodie with embroidered championship logo and double-layered hood.",
      sizes: ["M", "L", "XL", "XXL"],
    },
    {
      id: "snapback-cap",
      name: "BFC 3D Embroidered Snapback",
      category: "Headwear & Gear",
      price: 690,
      currency: "Rs",
      image: images.newsImage2,
      badge: "Arena Classic",
      description: "Structured 6-panel flat-brim cap with 3D raised BFC front lettering and moisture sweatband.",
      sizes: ["One Size"],
    },
    {
      id: "mma-gloves",
      name: "BFC Official Fight Gloves (4oz)",
      category: "Headwear & Gear",
      price: 2400,
      currency: "Rs",
      image: images.fighter1,
      badge: "Sanctioned Model",
      description: "Genuine leather combat gloves with layered EVA foam knuckle protection and dual-wrap wrist support.",
      sizes: ["M", "L", "XL"],
    },
    {
      id: "handwraps-pair",
      name: "BFC Elastic Boxing Handwraps (4.5m)",
      category: "Headwear & Gear",
      price: 350,
      currency: "Rs",
      image: images.fighter4,
      badge: "Training Essential",
      description: "Semi-elastic Mexican style handwraps for wrist stabilization and thumb lock protection.",
      sizes: ["Standard 4.5m"],
    },
    {
      id: "championship-belt-replica",
      name: "BFC Championship Belt Replica (Mini)",
      category: "Headwear & Gear",
      price: 4500,
      currency: "Rs",
      image: images.fighter2,
      badge: "Collector's Item",
      description: "Solid zinc alloy engraved gold plates mounted on genuine embossed leather strap.",
      sizes: ["Collector Box"],
    },
  ];

  const categories = [
    "All",
    "Fight Wear",
    "Rashguards",
    "Hoodies",
    "Headwear & Gear",
  ];

  const filteredProducts = products.filter(
    (p) => selectedCategory === "All" || p.category === selectedCategory
  );

  const handleSelectSize = (productId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAddToCart = (product: Product) => {
    const size = selectedSizes[product.id] || product.sizes[0]!;
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <PageHero
        label="Battle For Champions Official Store"
        title={
          <>
            Arena <span className="text-primary">Merch</span>
          </>
        }
        sub="Rep the fight with official BFC walkout gear, compression wear, and limited edition championship merchandise."
        image={images.trainingImage}
      />

      {/* Category Submenu & Cart Trigger */}
      <section className="sticky top-20 z-30 border-y border-border bg-surface-deep/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-3.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all cursor-pointer rounded-xs ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-[0_0_12px_rgba(239,68,68,0.5)]"
                    : "bg-surface-raised text-foreground/75 hover:bg-surface-raised/80 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-primary px-4 py-2 text-xs font-black uppercase tracking-wider text-primary-foreground hover:bg-primary-strong cursor-pointer rounded-xs shrink-0"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag</span>
            {totalItems > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-background text-foreground text-[10px] font-bold">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Store Features Bar */}
      <section className="border-b border-border bg-surface-raised/30 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Truck className="h-4 w-4 text-primary shrink-0" />
              <span>48h Islandwide Delivery</span>
            </div>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>100% Authentic Arena Gear</span>
            </div>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Package className="h-4 w-4 text-primary shrink-0" />
              <span>Free Arena Pick-up at BFC 2026</span>
            </div>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <RefreshCw className="h-4 w-4 text-primary shrink-0" />
              <span>Hassle-Free Size Exchanges</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <Section>
        <SectionHeading
          label="Catalog"
          title="Official Fight Gear"
          sub="Built with competition-grade materials for daily training and fight night dominance."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((p) => {
            const currentSize = selectedSizes[p.id] || p.sizes[0]!;
            return (
              <article
                key={p.id}
                className="border border-border bg-card-light text-card-light-foreground flex flex-col justify-between overflow-hidden shadow-sm hover:border-primary transition-all duration-300 group"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden bg-background/10">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {p.badge && (
                      <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-xs">
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-4 sm:p-5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                      {p.category}
                    </span>
                    <h3 className="mt-1 text-lg sm:text-xl font-bold uppercase leading-tight">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-xs text-card-light-foreground/75 leading-relaxed">
                      {p.description}
                    </p>
                    <p className="mt-3 font-display text-2xl font-black text-primary">
                      {p.currency} {p.price.toLocaleString()}
                    </p>

                    {/* Size Selector */}
                    {p.sizes.length > 1 && (
                      <div className="mt-3">
                        <span className="text-[10px] font-bold uppercase text-card-light-foreground/60 block mb-1">
                          Select Size:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {p.sizes.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => handleSelectSize(p.id, s)}
                              className={`h-7 px-2.5 text-[10px] font-bold uppercase border transition-colors cursor-pointer ${
                                currentSize === s
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-card-light-foreground/20 hover:border-primary text-card-light-foreground"
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 sm:p-5 pt-0">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(p)}
                    className="subscribe-cut w-full h-10 bg-card-light-foreground text-card-light text-xs font-black uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Cart Slide-Over Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-background/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-surface-deep border-l border-border h-full flex flex-col justify-between p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <h3 className="font-display text-2xl font-black uppercase">Your Fight Bag</h3>
                <span className="text-xs text-muted-foreground">({totalItems})</span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <ShoppingBag className="h-12 w-12 mx-auto stroke-1 opacity-50 mb-3" />
                  <p className="text-sm uppercase font-bold">Your bag is empty.</p>
                  <p className="text-xs mt-1">Select official fight gear from the catalog.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 border border-border bg-surface-raised p-3 items-center justify-between"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-16 w-16 object-cover bg-background"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold uppercase truncate">{item.product.name}</p>
                      <p className="text-[10px] text-muted-foreground">Size: {item.size}</p>
                      <p className="text-xs font-black text-primary mt-1">
                        Rs {item.product.price * item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center border border-border">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.product.id, item.size, -1)}
                        className="h-7 w-7 flex items-center justify-center hover:bg-primary hover:text-primary-foreground text-xs"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2 text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.product.id, item.size, 1)}
                        className="h-7 w-7 flex items-center justify-center hover:bg-primary hover:text-primary-foreground text-xs"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between text-sm uppercase font-bold mb-2">
                <span>Subtotal:</span>
                <span className="font-display text-2xl font-black text-primary">
                  Rs {cartTotal.toLocaleString()}
                </span>
              </div>
              <p className="text-[10px] text-muted-foreground mb-4">
                Taxes included. Delivery across Mauritius calculated at final step.
              </p>

              {checkoutNotice && (
                <div className="mb-4 bg-primary/10 border border-primary/40 p-3 text-xs text-primary font-bold uppercase text-center">
                  Order request initiated! A confirmation email will follow.
                </div>
              )}

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => setCheckoutNotice(true)}
                className="subscribe-cut w-full h-11 bg-primary text-primary-foreground text-xs font-black uppercase tracking-wider hover:bg-primary-strong disabled:opacity-50 cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
