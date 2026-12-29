"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  FolderPlus,
  Package,
  ArrowLeft,
  ImagePlus,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface AdminCategory {
  _id?: string;
  nameEn: string;
  nameNe: string;
  slug: string;
  image?: string;
}

interface AdminProduct {
  _id?: string;
  nameEn: string;
  nameNe: string;
  slug: string;
  category: string;
  shortDescriptionEn: string;
  startingPriceNpr: number | null;
  images: string[];
  featured?: boolean;
}

export default function AdminPage() {
  const [tab, setTab] = useState<"product" | "category" | "manage">("product");
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);

  // Category form state
  const [catNameEn, setCatNameEn] = useState("");
  const [catNameNe, setCatNameNe] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catImage, setCatImage] = useState("");

  // Product form state (supports 5-6+ photos)
  const [pNameEn, setPNameEn] = useState("");
  const [pNameNe, setPNameNe] = useState("");
  const [pSlug, setPSlug] = useState("");
  const [pCategory, setPCategory] = useState("l-shape");
  const [pDescEn, setPDescEn] = useState("");
  const [pPrice, setPPrice] = useState("");
  const [pFabric, setPFabric] = useState("");
  const [pFeatured, setPFeatured] = useState(false);
  const [photoInput, setPhotoInput] = useState("");
  const [pImages, setPImages] = useState<string[]>([]);

  const loadData = async () => {
    try {
      const [cRes, pRes] = await Promise.all([
        fetch("/api/categories"),
        fetch("/api/products"),
      ]);
      const cData = await cRes.json();
      const pData = await pRes.json();
      if (cData.ok) setCategories(cData.categories || []);
      if (pData.ok) setProducts(pData.products || []);
    } catch {
      // ignore initial offline load
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const toSlug = (val: string) =>
    val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const addPhotoUrl = () => {
    const clean = photoInput.trim();
    if (!clean) return;
    if (pImages.length >= 6) {
      setStatus({ type: "err", msg: "Maximum 6 photos per product." });
      return;
    }
    setPImages((prev) => [...prev, clean]);
    setPhotoInput("");
  };

  const removePhoto = (index: number) => {
    setPImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nameEn: catNameEn,
          nameNe: catNameNe,
          slug: catSlug || toSlug(catNameEn),
          image: catImage || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ type: "err", msg: data.error || "Could not create category" });
      } else {
        setStatus({ type: "ok", msg: "Category created successfully!" });
        setCatNameEn("");
        setCatNameNe("");
        setCatSlug("");
        setCatImage("");
        loadData();
      }
    } catch {
      setStatus({ type: "err", msg: "Network error. Check MongoDB connection." });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pImages.length === 0) {
      setStatus({ type: "err", msg: "Please add at least 1 photo URL." });
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nameEn: pNameEn,
          nameNe: pNameNe || pNameEn,
          slug: pSlug || toSlug(pNameEn),
          category: pCategory,
          shortDescriptionEn: pDescEn,
          startingPriceNpr: pPrice ? Number(pPrice) : null,
          fabricEn: pFabric || undefined,
          images: pImages,
          featured: pFeatured,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ type: "err", msg: data.error || "Could not save product" });
      } else {
        setStatus({ type: "ok", msg: "Product saved successfully!" });
        setPNameEn("");
        setPNameNe("");
        setPSlug("");
        setPDescEn("");
        setPPrice("");
        setPFabric("");
        setPImages([]);
        setPFeatured(false);
        loadData();
      }
    } catch {
      setStatus({ type: "err", msg: "Network error. Check MongoDB connection." });
    } finally {
      setLoading(false);
    }
  };

  const defaultCategories = [
    { slug: "l-shape", nameEn: "L-Shape Sofas" },
    { slug: "straight", nameEn: "Straight Sofas" },
    { slug: "chesterfield", nameEn: "Chesterfield" },
    { slug: "recliner", nameEn: "Recliners" },
    { slug: "sofa-cum-bed", nameEn: "Sofa Cum Bed" },
    { slug: "bed", nameEn: "Beds" },
    { slug: "chair", nameEn: "Chairs" },
    { slug: "home-daraz", nameEn: "Home Daraz" },
    { slug: "office-furniture", nameEn: "Office Daraz & Tables" },
    { slug: "hospital-furniture", nameEn: "Hospital Furniture" },
  ];

  const allCategoryOptions = [
    ...defaultCategories,
    ...categories.filter(
      (c) => !defaultCategories.some((d) => d.slug === c.slug)
    ),
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            A1 Sofa Control Panel
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-espresso">
            Admin Dashboard
          </h1>
        </div>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream-card px-5 text-xs font-semibold text-espresso hover:border-gold self-start"
        >
          <ArrowLeft className="h-4 w-4 text-gold-dark" />
          View Website
        </Link>
      </div>

      {/* Mobile-First Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border-warm bg-cream-soft p-1.5 mb-6">
        <button
          type="button"
          onClick={() => {
            setTab("product");
            setStatus(null);
          }}
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            tab === "product"
              ? "bg-espresso text-cream shadow-sm"
              : "text-espresso hover:bg-cream-card"
          }`}
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("category");
            setStatus(null);
          }}
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            tab === "category"
              ? "bg-espresso text-cream shadow-sm"
              : "text-espresso hover:bg-cream-card"
          }`}
        >
          <FolderPlus className="h-4 w-4" />
          Categories
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("manage");
            setStatus(null);
          }}
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            tab === "manage"
              ? "bg-espresso text-cream shadow-sm"
              : "text-espresso hover:bg-cream-card"
          }`}
        >
          <Package className="h-4 w-4" />
          Products ({products.length})
        </button>
      </div>

      {/* Status Alert */}
      {status && (
        <div
          className={`mb-6 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm ${
            status.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {status.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{status.msg}</span>
        </div>
      )}

      {/* TAB 1: Add Product (5-6 Photos) */}
      {tab === "product" && (
        <form
          onSubmit={handleCreateProduct}
          className="rounded-3xl border border-border-warm bg-cream-card p-5 sm:p-8 shadow-sm space-y-5"
        >
          <h2 className="font-display text-2xl font-semibold text-espresso">
            Add New Product (Up to 6 Photos)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block text-xs font-semibold text-espresso-light">
              Product Name (English) *
              <input
                type="text"
                required
                value={pNameEn}
                onChange={(e) => {
                  setPNameEn(e.target.value);
                  setPSlug(toSlug(e.target.value));
                }}
                placeholder="e.g., Wooden Home Daraz"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-espresso-light">
              Product Name (Nepali) *
              <input
                type="text"
                required
                value={pNameNe}
                onChange={(e) => setPNameNe(e.target.value)}
                placeholder="उदा: काठको घर दराज"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-espresso-light">
              Category *
              <select
                value={pCategory}
                onChange={(e) => setPCategory(e.target.value)}
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
              >
                {allCategoryOptions.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.nameEn}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-semibold text-espresso-light">
              Starting Price (NPR, optional)
              <input
                type="number"
                min={0}
                value={pPrice}
                onChange={(e) => setPPrice(e.target.value)}
                placeholder="Leave blank for Price on Inquiry"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-espresso-light sm:col-span-2">
              Short Description *
              <textarea
                rows={2}
                required
                value={pDescEn}
                onChange={(e) => setPDescEn(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm text-espresso focus:border-gold focus:outline-none"
              />
            </label>
          </div>

          {/* Photo URLs Adder (5-6 Photos) */}
          <div className="rounded-2xl border border-border-warm bg-cream-soft/70 p-4 space-y-3">
            <p className="text-xs font-semibold text-espresso">
              Product Photos ({pImages.length} / 6)
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={photoInput}
                onChange={(e) => setPhotoInput(e.target.value)}
                placeholder="Paste image URL or /images/sofas/..."
                className="flex-1 min-h-[44px] rounded-xl border border-border-warm bg-cream-card px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
              />
              <button
                type="button"
                onClick={addPhotoUrl}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-espresso px-4 text-xs font-semibold text-cream hover:bg-espresso-light cursor-pointer"
              >
                <ImagePlus className="h-4 w-4 text-gold-light" />
                Add
              </button>
            </div>

            {pImages.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-2">
                {pImages.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="relative aspect-square overflow-hidden rounded-xl border border-border-warm bg-cream-card"
                  >
                    <img
                      src={src}
                      alt={`Preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      aria-label="Remove photo"
                      className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-espresso cursor-pointer">
            <input
              type="checkbox"
              checked={pFeatured}
              onChange={(e) => setPFeatured(e.target.checked)}
              className="h-4 w-4 accent-espresso"
            />
            Show in Featured Designs on Homepage
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[52px] rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-espresso-light disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Saving..." : "Save Product to Website"}
          </button>
        </form>
      )}

      {/* TAB 2: Create Categories */}
      {tab === "category" && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreateCategory}
            className="rounded-3xl border border-border-warm bg-cream-card p-5 sm:p-8 shadow-sm space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold text-espresso">
              Create New Category
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-semibold text-espresso-light">
                Category Name (English) *
                <input
                  type="text"
                  required
                  value={catNameEn}
                  onChange={(e) => {
                    setCatNameEn(e.target.value);
                    setCatSlug(toSlug(e.target.value));
                  }}
                  placeholder="e.g., Hospital Table"
                  className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
                />
              </label>
              <label className="block text-xs font-semibold text-espresso-light">
                Category Name (Nepali) *
                <input
                  type="text"
                  required
                  value={catNameNe}
                  onChange={(e) => setCatNameNe(e.target.value)}
                  placeholder="उदा: हस्पिटल टेबल"
                  className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[50px] rounded-full bg-espresso px-6 text-sm font-semibold text-cream hover:bg-espresso-light disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Creating..." : "Create Category"}
            </button>
          </form>

          <div className="rounded-3xl border border-border-warm bg-cream-card p-5 sm:p-6">
            <h3 className="font-display text-xl font-semibold text-espresso mb-4">
              Active Categories ({allCategoryOptions.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {allCategoryOptions.map((c) => (
                <span
                  key={c.slug}
                  className="rounded-full border border-border-warm bg-cream px-3.5 py-1.5 text-xs font-semibold text-espresso"
                >
                  {c.nameEn}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Manage Products */}
      {tab === "manage" && (
        <div className="space-y-4">
          {products.length === 0 ? (
            <div className="rounded-3xl border border-border-warm bg-cream-card p-10 text-center text-sm text-espresso-muted">
              No custom products added in MongoDB yet. Use &ldquo;Add Product&rdquo; to add products with 5–6 photos.
            </div>
          ) : (
            products.map((prod) => (
              <div
                key={prod.slug}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border-warm bg-cream-card p-4 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-cream-soft border border-border-warm">
                    {prod.images[0] && (
                      <img
                        src={prod.images[0]}
                        alt={prod.nameEn}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-display text-xl font-semibold text-espresso leading-tight">
                      {prod.nameEn}
                    </p>
                    <p className="text-xs text-espresso-muted mt-0.5">
                      {prod.category} • {prod.images.length} photos
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}