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
  Lock,
  LogOut,
} from "lucide-react";

const ADMIN_PASS = "a1sofa2026";
const AUTH_KEY = "a1-admin-auth";

interface AdminCategory {
  _id?: string;
  nameEn: string;
  nameNe: string;
  slug: string;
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
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<"product" | "category" | "manage">("product");
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);

  // Category form state
  const [catNameEn, setCatNameEn] = useState("");
  const [catNameNe, setCatNameNe] = useState("");

  // Product form state (up to 6 real photos)
  const [pNameEn, setPNameEn] = useState("");
  const [pNameNe, setPNameNe] = useState("");
  const [pCategory, setPCategory] = useState("l-shape");
  const [pDescEn, setPDescEn] = useState("");
  const [pPrice, setPPrice] = useState("");
  const [pFeatured, setPFeatured] = useState(false);
  const [pImages, setPImages] = useState<string[]>([]);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(AUTH_KEY) === "1") {
        setAuthed(true);
      }
    } catch {
      // ignore
    }
  }, []);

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
      // ignore offline
    }
  };

  useEffect(() => {
    if (authed) loadData();
  }, [authed]);

  const toSlug = (val: string) =>
    val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASS) {
      setAuthed(true);
      setAuthError("");
      try {
        window.sessionStorage.setItem(AUTH_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setAuthError("Wrong password. Please try again.");
    }
  };

  const handleLogout = () => {
    setAuthed(false);
    setPasswordInput("");
    try {
      window.sessionStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  };

  // Real File Picker: pick 1–6 photos straight from phone gallery or laptop
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remaining = 6 - pImages.length;
    if (remaining <= 0) {
      setStatus({ type: "err", msg: "Maximum 6 photos allowed per product." });
      return;
    }

    const selected = files.slice(0, remaining);
    selected.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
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
          nameNe: catNameNe.trim() || catNameEn,
          slug: toSlug(catNameEn),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ type: "err", msg: data.error || "Could not create category" });
      } else {
        setStatus({ type: "ok", msg: "Category created successfully!" });
        setCatNameEn("");
        setCatNameNe("");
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
      setStatus({ type: "err", msg: "Please upload at least 1 photo." });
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
          nameNe: pNameNe.trim() || pNameEn,
          slug: toSlug(pNameEn),
          category: pCategory,
          shortDescriptionEn: pDescEn,
          startingPriceNpr: pPrice ? Number(pPrice) : null,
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
        setPDescEn("");
        setPPrice("");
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
    ...categories.filter((c) => !defaultCategories.some((d) => d.slug === c.slug)),
  ];

  // LOCKED LOGIN SCREEN
  if (!authed) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center justify-center px-4 py-12">
        <form
          onSubmit={handleLogin}
          className="w-full rounded-3xl border border-gold/40 bg-cream-card p-8 shadow-xl shadow-espresso/10 space-y-5 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-espresso text-gold-light">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-semibold text-espresso">
              Admin Login
            </h1>
            <p className="mt-1 text-xs text-espresso-muted">
              A1 Sofa Showroom Control Panel
            </p>
          </div>

          <input
            type="password"
            required
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="Enter admin password"
            className="w-full min-h-[50px] rounded-xl border border-border-warm bg-cream px-4 text-center text-sm text-espresso focus:border-gold focus:outline-none"
          />

          {authError && (
            <p className="text-xs font-medium text-red-600">{authError}</p>
          )}

          <button
            type="submit"
            className="w-full min-h-[50px] rounded-full bg-espresso text-sm font-semibold text-cream hover:bg-espresso-light transition-colors cursor-pointer"
          >
            Unlock Admin Panel
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-espresso-muted hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </form>
      </div>
    );
  }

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
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-espresso/20 bg-cream-card px-4 text-xs font-semibold text-espresso hover:border-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-gold-dark" />
            View Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border-warm bg-cream-soft p-1.5 mb-6">
        <button
          type="button"
          onClick={() => {
            setTab("product");
            setStatus(null);
          }}
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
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
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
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
          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
            tab === "manage"
              ? "bg-espresso text-cream shadow-sm"
              : "text-espresso hover:bg-cream-card"
          }`}
        >
          <Package className="h-4 w-4" />
          Products ({products.length})
        </button>
      </div>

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

      {/* TAB 1: Add Product with Real Photo Upload */}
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
                onChange={(e) => setPNameEn(e.target.value)}
                placeholder="e.g., Wooden Home Daraz"
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-espresso-light">
              Product Name (Nepali, Optional)
              <input
                type="text"
                value={pNameNe}
                onChange={(e) => setPNameNe(e.target.value)}
                placeholder="Leave blank to use English name"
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

          {/* REAL PHOTO UPLOAD FROM PHONE / LAPTOP */}
          <div className="rounded-2xl border-2 border-dashed border-gold/50 bg-cream-soft/60 p-5 text-center space-y-3">
            <p className="text-xs font-semibold text-espresso">
              Product Photos ({pImages.length} / 6)
            </p>
            <label className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-espresso px-6 text-xs sm:text-sm font-semibold text-cream hover:bg-espresso-light cursor-pointer">
              <ImagePlus className="h-4 w-4 text-gold-light" />
              Select Photos from Phone / Laptop
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {pImages.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-3">
                {pImages.map((src, idx) => (
                  <div
                    key={idx}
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

      {/* TAB 2: Categories */}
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
                  onChange={(e) => setCatNameEn(e.target.value)}
                  placeholder="e.g., Hospital Table"
                  className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
                />
              </label>
              <label className="block text-xs font-semibold text-espresso-light">
                Category Name (Nepali, Optional)
                <input
                  type="text"
                  value={catNameNe}
                  onChange={(e) => setCatNameNe(e.target.value)}
                  placeholder="Leave blank to use English name"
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
              No custom products added in MongoDB yet. Use &ldquo;Add Product&rdquo; to upload photos.
            </div>
          ) : (
            products.map((prod) => (
              <div
                key={prod.slug}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border-warm bg-cream-card p-4 shadow-sm"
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