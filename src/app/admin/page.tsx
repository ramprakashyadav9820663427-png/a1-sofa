"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FolderPlus,
  ImagePlus,
  LogOut,
  MessageCircle,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";

const ADMIN_PASS = "a1sofa2026";

interface CategoryItem {
  _id?: string;
  name: string;
  slug: string;
}

interface ProductItem {
  _id?: string;
  slug: string;
  name: string;
  nameNe?: string;
  category: string;
  price?: number | null;
  description?: string;
  images?: string[];
  featured?: boolean;
}

interface OrderItem {
  _id?: string;
  referenceCode?: string;
  customerName?: string;
  phone?: string;
  address?: string;
  shape?: string;
  lengthIn?: number | string;
  sideLengthIn?: number | string;
  depthIn?: number | string;
  heightIn?: number | string;
  roomDoorIn?: number | string;
  stairsIn?: number | string;
  notes?: string;
  createdAt?: string;
  status?: string;
}

type AdminTab = "add-product" | "categories" | "products" | "orders";

function compressImageToDataUrl(
  file: File,
  maxWidth = 1000,
  quality = 0.72
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(String(reader.result));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<AdminTab>("add-product");

  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [orders, setOrders] = useState<OrderItem[]>([]);

  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [saving, setSaving] = useState(false);
  const [compressing, setCompressing] = useState(false);

  const [newCatName, setNewCatName] = useState("");

  const [prodName, setProdName] = useState("");
  const [prodNameNe, setProdNameNe] = useState("");
  const [prodCategory, setProdCategory] = useState("l-shape");
  const [prodPrice, setProdPrice] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodImages, setProdImages] = useState<string[]>([]);
  const [prodFeatured, setProdFeatured] = useState(false);

  async function loadAllData() {
    try {
      const [catRes, prodRes, ordRes] = await Promise.all([
        fetch("/api/categories"),
        fetch("/api/products"),
        fetch("/api/orders"),
      ]);
      const catData = await catRes.json().catch(() => ({}));
      const prodData = await prodRes.json().catch(() => ({}));
      const ordData = await ordRes.json().catch(() => ({}));

      if (Array.isArray(catData.categories)) setCategories(catData.categories);
      if (Array.isArray(prodData.products)) setProducts(prodData.products);
      if (Array.isArray(ordData.orders)) setOrders(ordData.orders);
    } catch (err) {
      console.error("Failed to load admin data:", err);
    }
  }

  useEffect(() => {
    if (unlocked) {
      loadAllData();
    }
  }, [unlocked]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      setUnlocked(true);
      setAuthError("");
    } else {
      setAuthError("Wrong password. Please try again.");
    }
  }

  async function handlePhotoPick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const remaining = 6 - prodImages.length;
    const selected = files.slice(0, remaining);

    setCompressing(true);
    setErrorMsg("");
    try {
      const compressed = await Promise.all(
        selected.map((f) => compressImageToDataUrl(f))
      );
      setProdImages((prev) => [...prev, ...compressed].slice(0, 6));
    } catch {
      setErrorMsg("Could not process selected photo.");
    } finally {
      setCompressing(false);
    }
    e.target.value = "";
  }

  async function handleSaveProduct(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    setErrorMsg("");

    if (!prodName.trim() || !prodDesc.trim()) {
      setErrorMsg("Product Name and Description are required.");
      return;
    }

    setSaving(true);
    try {
      const slug = prodName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: prodName.trim(),
          nameNe: prodNameNe.trim() || prodName.trim(),
          slug,
          category: prodCategory,
          price: prodPrice.trim() ? Number(prodPrice) : null,
          description: prodDesc.trim(),
          images: prodImages,
          featured: prodFeatured,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Failed to save product");
      } else {
        setStatusMsg("Product saved successfully!");
        setProdName("");
        setProdNameNe("");
        setProdPrice("");
        setProdDesc("");
        setProdImages([]);
        setProdFeatured(false);
        loadAllData();
      }
    } catch {
      setErrorMsg("Failed to save product");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProduct(product: ProductItem) {
    const ok = window.confirm(`Delete "${product.name}"?`);
    if (!ok) return;

    setStatusMsg("");
    setErrorMsg("");
    try {
      const query = product._id
        ? `id=${encodeURIComponent(product._id)}`
        : `slug=${encodeURIComponent(product.slug)}`;
      const res = await fetch(`/api/products?${query}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Failed to delete product");
      } else {
        setStatusMsg(`Deleted "${product.name}"`);
        setProducts((prev) =>
          prev.filter(
            (item) => item._id !== product._id && item.slug !== product.slug
          )
        );
      }
    } catch {
      setErrorMsg("Failed to delete product");
    }
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    setErrorMsg("");
    if (!newCatName.trim()) return;

    setSaving(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCatName.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Failed to add category");
      } else {
        setStatusMsg("Category added!");
        setNewCatName("");
        loadAllData();
      }
    } catch {
      setErrorMsg("Failed to add category");
    } finally {
      setSaving(false);
    }
  }

  if (!unlocked) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
        <form
          onSubmit={handleLogin}
          className="w-full rounded-3xl border border-[#E5DED2] bg-[#FFFCF7] p-7 shadow-sm"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89146]">
            A1 Sofa Control Panel
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#2B1A12]">
            Admin Login
          </h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            className="mt-5 min-h-[48px] w-full rounded-xl border border-[#E5DED2] bg-white px-4 text-sm text-[#2B1A12] outline-none focus:border-[#C69A45]"
          />
          {authError && (
            <p className="mt-2 text-xs font-medium text-red-600">{authError}</p>
          )}
          <button
            type="submit"
            className="mt-4 min-h-[48px] w-full rounded-full bg-[#2B1A12] text-sm font-semibold text-[#F8F5EF] transition hover:bg-[#3F261A]"
          >
            Login to Dashboard
          </button>
        </form>
      </main>
    );
  }

  const allCategoryOptions = [
    { slug: "l-shape", name: "L-Shape Sofas" },
    { slug: "straight", name: "Straight Sofas" },
    { slug: "chesterfield", name: "Chesterfield" },
    { slug: "recliner", name: "Recliners" },
    { slug: "sofa-cum-bed", name: "Sofa Cum Bed" },
    { slug: "bed", name: "Beds" },
    { slug: "chair", name: "Chairs" },
    { slug: "home-daraz", name: "Home Daraz" },
    { slug: "office-furniture", name: "Office Furniture" },
    { slug: "hospital-furniture", name: "Hospital Furniture" },
    ...categories.filter(
      (c) =>
        ![
          "l-shape",
          "straight",
          "chesterfield",
          "recliner",
          "sofa-cum-bed",
          "bed",
          "chair",
          "home-daraz",
          "office-furniture",
          "hospital-furniture",
        ].includes(c.slug)
    ),
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89146]">
            A1 Sofa Control Panel
          </p>
          <h1 className="font-serif text-3xl font-semibold text-[#2B1A12] sm:text-4xl">
            Admin Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5DED2] bg-[#FFFCF7] px-4 text-xs font-semibold text-[#2B1A12]"
          >
            <ArrowLeft className="h-4 w-4" />
            View Website
          </Link>
          <button
            type="button"
            onClick={() => setUnlocked(false)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 text-xs font-semibold text-red-700"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-[#F3EEE4] p-2 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => setTab("add-product")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-semibold sm:text-sm ${
            tab === "add-product" ? "bg-[#2B1A12] text-[#F8F5EF]" : "text-[#2B1A12]"
          }`}
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
        <button
          type="button"
          onClick={() => setTab("categories")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-semibold sm:text-sm ${
            tab === "categories" ? "bg-[#2B1A12] text-[#F8F5EF]" : "text-[#2B1A12]"
          }`}
        >
          <FolderPlus className="h-4 w-4" /> Categories
        </button>
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-semibold sm:text-sm ${
            tab === "products" ? "bg-[#2B1A12] text-[#F8F5EF]" : "text-[#2B1A12]"
          }`}
        >
          <Package className="h-4 w-4" /> Products ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("orders")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-semibold sm:text-sm ${
            tab === "orders" ? "bg-[#2B1A12] text-[#F8F5EF]" : "text-[#2B1A12]"
          }`}
        >
          <ShoppingBag className="h-4 w-4" /> Orders ({orders.length})
        </button>
      </div>

      {statusMsg && (
        <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      {tab === "add-product" && (
        <form
          onSubmit={handleSaveProduct}
          className="mt-6 rounded-3xl border border-[#E5DED2] bg-[#FFFCF7] p-6"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#2B1A12]">
            Add New Product (Up to 6 Photos)
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#2B1A12]/80">
                Product Name (English) *
              </label>
              <input
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="e.g., Wooden Home Daraz"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E5DED2] bg-white px-3 text-sm outline-none focus:border-[#C69A45]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2B1A12]/80">
                Product Name (Nepali, Optional)
              </label>
              <input
                value={prodNameNe}
                onChange={(e) => setProdNameNe(e.target.value)}
                placeholder="Leave blank to use English name"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E5DED2] bg-white px-3 text-sm outline-none focus:border-[#C69A45]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2B1A12]/80">
                Category *
              </label>
              <select
                value={prodCategory}
                onChange={(e) => setProdCategory(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E5DED2] bg-white px-3 text-sm outline-none focus:border-[#C69A45]"
              >
                {allCategoryOptions.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2B1A12]/80">
                Starting Price (NPR, optional)
              </label>
              <input
                type="number"
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
                placeholder="Leave blank for Price on Inquiry"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-[#E5DED2] bg-white px-3 text-sm outline-none focus:border-[#C69A45]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="text-xs font-semibold text-[#2B1A12]/80">
              Short Description *
            </label>
            <textarea
              rows={3}
              value={prodDesc}
              onChange={(e) => setProdDesc(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E5DED2] bg-white p-3 text-sm outline-none focus:border-[#C69A45]"
            />
          </div>

          <div className="mt-5 rounded-2xl border border-dashed border-[#C69A45]/70 bg-[#FBF7F0] p-5 text-center">
            <p className="text-xs font-semibold text-[#2B1A12]/80">
              Product Photos ({prodImages.length} / 6) — Auto-compressed for fast loading
            </p>
            <label className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#2B1A12] px-5 text-xs font-semibold text-[#F8F5EF]">
              <ImagePlus className="h-4 w-4" />
              {compressing ? "Compressing..." : "Select Photos from Phone / Laptop"}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoPick}
                disabled={compressing}
                className="hidden"
              />
            </label>

            {prodImages.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {prodImages.map((src, i) => (
                  <div
                    key={i}
                    className="relative overflow-hidden rounded-xl border border-[#E5DED2]"
                  >
                    <img
                      src={src}
                      alt={`Preview ${i + 1}`}
                      className="h-20 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setProdImages((prev) => prev.filter((_, idx) => idx !== i))
                      }
                      className="absolute right-1 top-1 rounded-full bg-red-600 p-1 text-white"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <label className="mt-4 inline-flex items-center gap-2 text-sm text-[#2B1A12]">
            <input
              type="checkbox"
              checked={prodFeatured}
              onChange={(e) => setProdFeatured(e.target.checked)}
              className="h-4 w-4"
            />
            Show in Featured Designs on Homepage
          </label>

          <div className="mt-6">
            <button
              type="submit"
              disabled={saving || compressing}
              className="min-h-[48px] w-full rounded-full bg-[#2B1A12] text-sm font-semibold text-[#F8F5EF] transition hover:bg-[#3F261A] disabled:opacity-60 sm:w-auto sm:px-10"
            >
              {saving ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      )}

      {tab === "categories" && (
        <div className="mt-6 rounded-3xl border border-[#E5DED2] bg-[#FFFCF7] p-6">
          <h2 className="font-serif text-2xl font-semibold text-[#2B1A12]">
            Manage Categories
          </h2>
          <form
            onSubmit={handleAddCategory}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <input
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="e.g., Dining Table"
              className="min-h-[44px] flex-1 rounded-xl border border-[#E5DED2] bg-white px-4 text-sm outline-none focus:border-[#C69A45]"
            />
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] rounded-full bg-[#2B1A12] px-6 text-sm font-semibold text-[#F8F5EF]"
            >
              + Add Category
            </button>
          </form>
          <div className="mt-5 flex flex-wrap gap-2">
            {allCategoryOptions.map((c) => (
              <span
                key={c.slug}
                className="rounded-full border border-[#E5DED2] bg-[#F3EEE4] px-4 py-1.5 text-xs font-medium text-[#2B1A12]"
              >
                {c.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {tab === "products" && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.length === 0 ? (
            <p className="col-span-full rounded-2xl border border-[#E5DED2] bg-[#FFFCF7] p-6 text-center text-sm text-[#2B1A12]/70">
              No custom products saved yet.
            </p>
          ) : (
            products.map((p) => (
              <div
                key={p._id ?? p.slug}
                className="overflow-hidden rounded-2xl border border-[#E5DED2] bg-[#FFFCF7]"
              >
                <img
                  src={p.images?.[0] || "/images/hero/hero-sofa.jpg"}
                  alt={p.name}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase text-[#B89146]">
                    {p.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#2B1A12]">
                    {p.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <Link
                      href={`/sofa/${p.slug}`}
                      className="text-xs font-semibold text-[#2B1A12] underline"
                    >
                      Open Page →
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "orders" && (
        <div className="mt-6 space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-3xl border border-[#E5DED2] bg-[#FFFCF7] p-8 text-center text-sm text-[#2B1A12]/70">
              No customer measurement orders yet. Orders submitted from{" "}
              <Link href="/measure" className="font-semibold underline">
                /measure
              </Link>{" "}
              will appear here.
            </div>
          ) : (
            orders.map((ord) => {
              const phoneDigits = String(ord.phone ?? "").replace(/\D/g, "");
              const waLink = phoneDigits
                ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
                    `Hello ${ord.customerName || ""}, thank you for your custom sofa order (${ord.referenceCode || ""}) at A1 Sofa House & Furniture.`
                  )}`
                : "";
              return (
                <div
                  key={ord._id ?? ord.referenceCode}
                  className="rounded-2xl border border-[#E5DED2] bg-[#FFFCF7] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-[#E3C77F]/35 px-3 py-1 text-xs font-semibold text-[#2B1A12]">
                        {ord.referenceCode || "Order"}
                      </span>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-[#2B1A12]">
                        {ord.customerName || "Customer"}
                      </h3>
                    </div>
                    {ord.createdAt && (
                      <p className="text-xs text-[#2B1A12]/60">
                        {new Date(ord.createdAt).toLocaleString()}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 grid gap-2 text-sm text-[#2B1A12]/85 sm:grid-cols-2">
                    {ord.phone && (
                      <p>
                        <strong>Phone:</strong> {ord.phone}
                      </p>
                    )}
                    {ord.address && (
                      <p>
                        <strong>Address:</strong> {ord.address}
                      </p>
                    )}
                    {ord.shape && (
                      <p>
                        <strong>Shape:</strong> {ord.shape}
                      </p>
                    )}
                    {(ord.lengthIn || ord.depthIn || ord.heightIn) && (
                      <p>
                        <strong>Size (in):</strong> L: {ord.lengthIn ?? "-"}
                        {ord.sideLengthIn ? `, Side: ${ord.sideLengthIn}` : ""}, D:{" "}
                        {ord.depthIn ?? "-"}, H: {ord.heightIn ?? "-"}
                      </p>
                    )}
                    {ord.notes && (
                      <p className="sm:col-span-2">
                        <strong>Notes:</strong> {ord.notes}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {waLink && (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2B1A12] px-5 text-xs font-semibold text-[#F8F5EF]"
                      >
                        <MessageCircle className="h-4 w-4" /> Reply on WhatsApp
                      </a>
                    )}
                    {ord.phone && (
                      <a
                        href={`tel:${ord.phone}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2B1A12]/25 px-5 text-xs font-semibold text-[#2B1A12]"
                      >
                        <Phone className="h-4 w-4" /> Call Customer
                      </a>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </main>
  );
}