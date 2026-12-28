"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  MessageCircle,
  ArrowLeft,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getSofaBySlug } from "@/data/sofas";
import {
  getMeasurementWarnings,
  measurementOrderSchema,
} from "@/lib/validation";
import ShapeDiagrams from "@/components/measure/ShapeDiagrams";
import type { MeasurementOrderInput, SofaShape } from "@/types";

export default function MeasurementForm() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const sofaSlug = searchParams.get("sofa") || "";
  const selectedSofa = sofaSlug ? getSofaBySlug(sofaSlug) : undefined;

  const [step, setStep] = useState<"form" | "review" | "success">("form");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<{
    orderId: string;
    whatsappUrl: string;
    savedToDatabase: boolean;
  } | null>(null);

  const [shape, setShape] = useState<SofaShape>(
    selectedSofa?.category === "l-shape" ? "l-shape" : "straight"
  );
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [lengthInches, setLengthInches] = useState(
    selectedSofa ? String(selectedSofa.standardSizeInches.length) : "84"
  );
  const [sideLengthInches, setSideLengthInches] = useState("72");
  const [depthInches, setDepthInches] = useState(
    selectedSofa ? String(selectedSofa.standardSizeInches.depth) : "35"
  );
  const [heightInches, setHeightInches] = useState(
    selectedSofa ? String(selectedSofa.standardSizeInches.height) : "34"
  );
  const [roomLengthInches, setRoomLengthInches] = useState("144");
  const [roomWidthInches, setRoomWidthInches] = useState("120");
  const [doorWidthInches, setDoorWidthInches] = useState("34");
  const [stairsWidthInches, setStairsWidthInches] = useState("");
  const [fabricPreference, setFabricPreference] = useState("");
  const [colorPreference, setColorPreference] = useState("");
  const [notes, setNotes] = useState("");

  const payload: MeasurementOrderInput = useMemo(
    () => ({
      customerName,
      phone,
      email: email || undefined,
      address,
      sofaSlug: selectedSofa?.slug,
      sofaName: selectedSofa?.name[lang],
      shape,
      lengthInches: Number(lengthInches),
      sideLengthInches: shape === "l-shape" ? Number(sideLengthInches) : undefined,
      depthInches: Number(depthInches),
      heightInches: Number(heightInches),
      roomLengthInches: Number(roomLengthInches),
      roomWidthInches: Number(roomWidthInches),
      doorWidthInches: Number(doorWidthInches),
      stairsWidthInches: stairsWidthInches ? Number(stairsWidthInches) : undefined,
      fabricPreference: fabricPreference || undefined,
      colorPreference: colorPreference || undefined,
      notes: notes || undefined,
      language: lang,
    }),
    [
      customerName,
      phone,
      email,
      address,
      selectedSofa,
      lang,
      shape,
      lengthInches,
      sideLengthInches,
      depthInches,
      heightInches,
      roomLengthInches,
      roomWidthInches,
      doorWidthInches,
      stairsWidthInches,
      fabricPreference,
      colorPreference,
      notes,
    ]
  );

  const warnings = useMemo(
    () => getMeasurementWarnings(payload, lang),
    [payload, lang]
  );

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const parsed = measurementOrderSchema.safeParse(payload);
    if (!parsed.success) {
      const firstError =
        Object.values(parsed.error.flatten().fieldErrors).flat()[0] ||
        "Please check required fields.";
      setErrorMsg(firstError);
      return;
    }
    setStep("review");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitOrder = async () => {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not submit order.");
        setSubmitting(false);
        return;
      }
      setOrderResult({
        orderId: data.orderId,
        whatsappUrl: data.whatsappUrl,
        savedToDatabase: data.savedToDatabase,
      });
      setStep("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (step === "success" && orderResult) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-cream-card p-8 sm:p-10 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-14 w-14 text-gold-dark" />
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-espresso">
          {lang === "ne" ? "अर्डर विवरण तयार भयो!" : "Order Request Ready!"}
        </h2>
        <p className="mt-2 text-sm text-espresso-muted">
          Order ID:{" "}
          <span className="font-semibold text-espresso">
            {orderResult.orderId}
          </span>
        </p>
        <p className="mt-4 max-w-md mx-auto text-sm leading-relaxed text-espresso-light">
          {lang === "ne"
            ? "अब तलको बटन थिचेर भरतपुर शोरूमसँग सिधै WhatsApp मा मूल्य र डेलिभरी पक्का गर्नुहोस्।"
            : "Click below to send your complete measurement summary directly to our Bharatpur showroom on WhatsApp."}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={orderResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-whatsapp px-8 text-sm font-semibold text-white shadow-md hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="h-5 w-5" />
            {lang === "ne" ? "WhatsApp मा पठाउनुहोस्" : "Confirm on WhatsApp"}
          </a>

          <button
            type="button"
            onClick={() => {
              setStep("form");
              setOrderResult(null);
            }}
            className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-espresso/20 bg-cream px-7 text-sm font-semibold text-espresso hover:border-gold cursor-pointer"
          >
            {lang === "ne" ? "नयाँ नाप पठाउनुहोस्" : "Submit Another"}
          </button>
        </div>
      </div>
    );
  }

  if (step === "review") {
    return (
      <div className="rounded-3xl border border-border-warm bg-cream-card p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            {lang === "ne" ? "अन्तिम जाँच" : "Review Before Sending"}
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-espresso">
            {lang === "ne" ? "तपाईंको नाप विवरण" : "Confirm Your Measurements"}
          </h2>
        </div>

        <ShapeDiagrams
          shape={shape}
          length={lengthInches}
          sideLength={sideLengthInches}
          depth={depthInches}
        />

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-border-warm bg-cream p-5 text-sm">
          <div>
            <dt className="text-espresso-muted">Customer</dt>
            <dd className="font-semibold text-espresso">{customerName}</dd>
          </div>
          <div>
            <dt className="text-espresso-muted">Phone</dt>
            <dd className="font-semibold text-espresso">{phone}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-espresso-muted">Address</dt>
            <dd className="font-semibold text-espresso">{address}</dd>
          </div>
          <div>
            <dt className="text-espresso-muted">Shape & Main Length</dt>
            <dd className="font-semibold text-espresso">
              {shape === "l-shape" ? "L-Shape" : "Straight"} — {lengthInches}&quot;
              {shape === "l-shape" ? ` × ${sideLengthInches}" side` : ""}
            </dd>
          </div>
          <div>
            <dt className="text-espresso-muted">Depth / Height</dt>
            <dd className="font-semibold text-espresso">
              {depthInches}&quot; / {heightInches}&quot;
            </dd>
          </div>
          <div>
            <dt className="text-espresso-muted">Room Size</dt>
            <dd className="font-semibold text-espresso">
              {roomLengthInches}&quot; × {roomWidthInches}&quot;
            </dd>
          </div>
          <div>
            <dt className="text-espresso-muted">Door / Stairs Width</dt>
            <dd className="font-semibold text-espresso">
              {doorWidthInches}&quot;
              {stairsWidthInches ? ` / ${stairsWidthInches}"` : ""}
            </dd>
          </div>
        </dl>

        {errorMsg && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMsg}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => setStep("form")}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream px-6 text-sm font-semibold text-espresso hover:border-gold cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === "ne" ? "फेरि सच्याउनुहोस्" : "Edit Details"}
          </button>

          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmitOrder}
            className="inline-flex flex-1 min-h-[52px] items-center justify-center gap-2 rounded-full bg-espresso px-8 text-sm font-semibold text-cream hover:bg-espresso-light disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4 text-gold-light" />
            {submitting
              ? lang === "ne"
                ? "पठाउँदैछ..."
                : "Sending..."
              : lang === "ne"
              ? "अर्डर सुरक्षित गरी WhatsApp मा जानुहोस्"
              : "Save Order & Continue to WhatsApp"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleReview}
      className="rounded-3xl border border-border-warm bg-cream-card p-6 sm:p-8 shadow-sm space-y-8"
    >
      {selectedSofa && (
        <div className="rounded-2xl border border-gold/40 bg-cream-soft px-4 py-3 text-sm text-espresso">
          <span className="font-semibold">Selected Design:</span>{" "}
          {selectedSofa.name[lang]}
        </div>
      )}

      {/* Shape Toggle */}
      <div>
        <label className="block text-sm font-semibold text-espresso mb-3">
          {lang === "ne" ? "सोफाको आकार छान्नुहोस्" : "Select Sofa Shape"} *
        </label>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {(["straight", "l-shape"] as SofaShape[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setShape(s)}
              className={`min-h-[48px] rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                shape === s
                  ? "border-gold bg-espresso text-cream"
                  : "border-border-warm bg-cream text-espresso hover:border-gold/60"
              }`}
            >
              {s === "straight"
                ? lang === "ne"
                  ? "स्ट्रेट सोफा"
                  : "Straight Sofa"
                : lang === "ne"
                ? "L-सेप सोफा"
                : "L-Shape Sofa"}
            </button>
          ))}
        </div>

        <ShapeDiagrams
          shape={shape}
          length={lengthInches}
          sideLength={sideLengthInches}
          depth={depthInches}
        />
      </div>

      {/* Measurements (Inches) */}
      <div>
        <h3 className="font-display text-2xl font-semibold text-espresso mb-4">
          {lang === "ne" ? "नाप विवरण (इन्चमा)" : "Measurements (in Inches)"}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <label className="block text-xs font-semibold text-espresso-light">
            Main Length (&quot;) *
            <input
              type="number"
              required
              min={36}
              max={240}
              value={lengthInches}
              onChange={(e) => setLengthInches(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          {shape === "l-shape" && (
            <label className="block text-xs font-semibold text-espresso-light">
              Side Length (&quot;) *
              <input
                type="number"
                required
                min={36}
                max={200}
                value={sideLengthInches}
                onChange={(e) => setSideLengthInches(e.target.value)}
                className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
              />
            </label>
          )}

          <label className="block text-xs font-semibold text-espresso-light">
            Depth (&quot;) *
            <input
              type="number"
              required
              min={22}
              max={55}
              value={depthInches}
              onChange={(e) => setDepthInches(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Height (&quot;) *
            <input
              type="number"
              required
              min={24}
              max={54}
              value={heightInches}
              onChange={(e) => setHeightInches(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Room Length (&quot;) *
            <input
              type="number"
              required
              min={60}
              max={600}
              value={roomLengthInches}
              onChange={(e) => setRoomLengthInches(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Room Width (&quot;) *
            <input
              type="number"
              required
              min={60}
              max={600}
              value={roomWidthInches}
              onChange={(e) => setRoomWidthInches(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Door Width (&quot;) *
            <input
              type="number"
              required
              min={18}
              max={120}
              value={doorWidthInches}
              onChange={(e) => setDoorWidthInches(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Stairs Width (&quot;)
            <input
              type="number"
              min={18}
              max={120}
              placeholder="Optional"
              value={stairsWidthInches}
              onChange={(e) => setStairsWidthInches(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>
        </div>

        {/* Smart Warnings */}
        {warnings.length > 0 && (
          <div className="mt-5 space-y-2.5">
            {warnings.map((w) => (
              <div
                key={w.id}
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                  w.level === "warning"
                    ? "border-amber-300 bg-amber-50 text-amber-900"
                    : "border-border-warm bg-cream-soft text-espresso-light"
                }`}
              >
                {w.level === "warning" ? (
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                ) : (
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-gold-dark" />
                )}
                <span>{w.message}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Customer Details */}
      <div>
        <h3 className="font-display text-2xl font-semibold text-espresso mb-4">
          {lang === "ne" ? "तपाईंको सम्पर्क विवरण" : "Your Contact Details"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-xs font-semibold text-espresso-light">
            Full Name *
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Phone / WhatsApp *
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Email (Optional)
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Delivery Address *
            <input
              type="text"
              required
              placeholder="e.g., Hakimchowk, Bharatpur"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Fabric Preference
            <input
              type="text"
              placeholder="e.g., Velvet, Linen, Leatherette"
              value={fabricPreference}
              onChange={(e) => setFabricPreference(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light">
            Colour Preference
            <input
              type="text"
              placeholder="e.g., Cream, Espresso Brown"
              value={colorPreference}
              onChange={(e) => setColorPreference(e.target.value)}
              className="mt-1.5 w-full min-h-[46px] rounded-xl border border-border-warm bg-cream px-3.5 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-espresso-light sm:col-span-2">
            Additional Notes
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-3 text-sm text-espresso focus:border-gold focus:outline-none"
            />
          </label>
        </div>
      </div>

      {errorMsg && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        className="w-full min-h-[54px] rounded-full bg-espresso px-8 text-sm sm:text-base font-semibold text-cream shadow-md hover:bg-espresso-light transition-colors cursor-pointer"
      >
        {lang === "ne" ? "पठाउनु अघि समीक्षा गर्नुहोस्" : "Review Measurements Before Sending"}
      </button>
    </form>
  );
}