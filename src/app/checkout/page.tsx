"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

const FREE_SHIPPING = 100;
const SHIPPING_FEE = 10;

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC",
];

type Step = 0 | 1 | 2;
const stepLabels = ["Contact", "Delivery", "Payment"];

interface FormState {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  cardName: string;
}

const initialForm: FormState = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address: "",
  city: "Houston",
  state: "TX",
  zip: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  cardName: "",
};

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [processing, setProcessing] = useState(false);

  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let value = e.target.value;
    if (key === "cardNumber")
      value = value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    if (key === "cardExpiry") {
      value = value.replace(/\D/g, "").slice(0, 4);
      if (value.length > 2) value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    if (key === "cardCvc") value = value.replace(/\D/g, "").slice(0, 4);
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validateStep = (s: Step): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (s === 0) {
      if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address";
      if (!form.firstName.trim()) errs.firstName = "First name is required";
      if (!form.lastName.trim()) errs.lastName = "Last name is required";
      if (form.phone.replace(/\D/g, "").length < 8) errs.phone = "Enter a valid phone number";
    }
    if (s === 1) {
      if (!form.address.trim()) errs.address = "Shipping address is required";
      if (!form.city.trim()) errs.city = "City is required";
      if (!/^\d{5}(-\d{4})?$/.test(form.zip)) errs.zip = "Enter a valid ZIP code";
    }
    if (s === 2) {
      if (form.cardNumber.replace(/\s/g, "").length !== 16)
        errs.cardNumber = "Enter the 16-digit card number";
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) errs.cardExpiry = "MM/YY";
      if (form.cardCvc.length < 3) errs.cardCvc = "3–4 digits";
      if (!form.cardName.trim()) errs.cardName = "Name on card is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(2, s + 1) as Step);
  };

  const placeOrder = async () => {
    if (!validateStep(2)) return;
    setProcessing(true);
    // Sample build: simulate Stripe payment intent + confirmation round-trip
    await new Promise((r) => setTimeout(r, 2200));
    const orderNumber = `DG-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    sessionStorage.setItem(
      "dg-last-order",
      JSON.stringify({
        orderNumber,
        total,
        email: form.email,
        name: `${form.firstName} ${form.lastName}`,
        items: items.map((i) => ({ name: i.name, brand: i.brand, ml: i.ml, qty: i.qty, price: i.price, image: i.image })),
      })
    );
    clearCart();
    router.push("/checkout/success");
  };

  if (items.length === 0 && !processing) {
    return (
      <div className="min-h-[60svh] flex flex-col items-center justify-center gap-6 px-4 text-center">
        <p className="font-display text-3xl">Your bag is empty</p>
        <p className="text-ivory-muted">Add a fragrance before checking out.</p>
        <Link href="/shop" className="btn-gold">
          Explore Fragrances
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-24">
      <header className="mb-10 text-center">
        <p className="eyebrow mb-3">Almost yours</p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium">
          Secure <span className="text-gold-gradient italic">Checkout</span>
        </h1>
      </header>

      {/* Stepper */}
      <nav aria-label="Checkout progress" className="mb-12">
        <ol className="flex items-center justify-center gap-0">
          {stepLabels.map((label, i) => (
            <li key={label} className="flex items-center">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-400 ${
                    i < step
                      ? "bg-gold border-gold text-night"
                      : i === step
                        ? "border-gold text-gold"
                        : "border-line-soft text-sand"
                  }`}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </span>
                <span
                  className={`text-[10px] tracking-[0.22em] uppercase ${
                    i <= step ? "text-gold" : "text-sand"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < 2 && (
                <div
                  className={`w-16 sm:w-28 h-px mx-3 mb-6 transition-colors duration-500 ${
                    i < step ? "bg-gold" : "bg-line-soft"
                  }`}
                />
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
        {/* Form */}
        <div className="glass-card p-7 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === 0 && (
                <fieldset className="space-y-6">
                  <legend className="font-display text-2xl mb-6">
                    Contact Information
                  </legend>
                  <Field
                    label="Email address"
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    error={errors.email}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field
                      label="First name"
                      id="firstName"
                      value={form.firstName}
                      onChange={set("firstName")}
                      error={errors.firstName}
                      autoComplete="given-name"
                    />
                    <Field
                      label="Last name"
                      id="lastName"
                      value={form.lastName}
                      onChange={set("lastName")}
                      error={errors.lastName}
                      autoComplete="family-name"
                    />
                  </div>
                  <Field
                    label="Phone number"
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    error={errors.phone}
                    autoComplete="tel"
                    placeholder="(713) 555-0100"
                  />
                </fieldset>
              )}

              {step === 1 && (
                <fieldset className="space-y-6">
                  <legend className="font-display text-2xl mb-6">
                    Shipping Address
                  </legend>
                  <Field
                    label="Street address"
                    id="address"
                    value={form.address}
                    onChange={set("address")}
                    error={errors.address}
                    autoComplete="street-address"
                    placeholder="Street, apartment or suite"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    <Field
                      label="City"
                      id="city"
                      value={form.city}
                      onChange={set("city")}
                      error={errors.city}
                      autoComplete="address-level2"
                    />
                    <div>
                      <label htmlFor="state" className="label-lux">
                        State
                      </label>
                      <select
                        id="state"
                        value={form.state}
                        onChange={set("state")}
                        className="input-lux cursor-pointer"
                        autoComplete="address-level1"
                      >
                        {US_STATES.map((st) => (
                          <option key={st} value={st} className="bg-night-soft">
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <Field
                      label="ZIP code"
                      id="zip"
                      value={form.zip}
                      onChange={set("zip")}
                      error={errors.zip}
                      autoComplete="postal-code"
                      inputMode="numeric"
                      placeholder="77056"
                    />
                  </div>
                  <div className="border border-gold/30 bg-gold/6 px-5 py-4 flex gap-3 text-sm text-ivory-muted">
                    <ShieldCheck size={18} className="text-gold shrink-0 mt-0.5" />
                    <p>
                      Orders placed before 2 PM CT{" "}
                      <span className="text-ivory">ship the same day</span> from
                      our Houston warehouse — free over $100.
                    </p>
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <fieldset className="space-y-6">
                  <legend className="font-display text-2xl mb-2">Payment</legend>
                  <div className="flex items-center gap-2 text-xs text-sand mb-4">
                    <Lock size={12} className="text-gold" />
                    Encrypted &amp; processed securely by Stripe
                  </div>
                  <Field
                    label="Card number"
                    id="cardNumber"
                    value={form.cardNumber}
                    onChange={set("cardNumber")}
                    error={errors.cardNumber}
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    inputMode="numeric"
                    icon={<CreditCard size={16} className="text-sand" />}
                  />
                  <div className="grid grid-cols-2 gap-6">
                    <Field
                      label="Expiry"
                      id="cardExpiry"
                      value={form.cardExpiry}
                      onChange={set("cardExpiry")}
                      error={errors.cardExpiry}
                      autoComplete="cc-exp"
                      placeholder="MM/YY"
                      inputMode="numeric"
                    />
                    <Field
                      label="CVC"
                      id="cardCvc"
                      value={form.cardCvc}
                      onChange={set("cardCvc")}
                      error={errors.cardCvc}
                      autoComplete="cc-csc"
                      placeholder="123"
                      inputMode="numeric"
                    />
                  </div>
                  <Field
                    label="Name on card"
                    id="cardName"
                    value={form.cardName}
                    onChange={set("cardName")}
                    error={errors.cardName}
                    autoComplete="cc-name"
                  />
                </fieldset>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex items-center justify-between mt-10 pt-7 border-t border-line-soft">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1) as Step)}
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.2em] uppercase text-ivory-muted hover:text-gold transition-colors cursor-pointer"
                disabled={processing}
              >
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 text-[12px] tracking-[0.2em] uppercase text-ivory-muted hover:text-gold transition-colors"
              >
                <ArrowLeft size={14} /> Bag
              </Link>
            )}

            {step < 2 ? (
              <button onClick={next} className="btn-gold">
                Continue
              </button>
            ) : (
              <button
                onClick={placeOrder}
                disabled={processing}
                className="btn-gold min-w-[220px]"
              >
                {processing ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    <Lock size={14} />
                    Pay {formatPrice(total)}
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Summary */}
        <aside className="self-start lg:sticky lg:top-32">
          <div className="glass-card p-7">
            <h2 className="font-display text-lg mb-6">Order Summary</h2>
            <ul className="space-y-4 max-h-72 overflow-y-auto pr-1 mb-6">
              {items.map((item) => (
                <li key={`${item.productId}-${item.ml}`} className="flex gap-4">
                  <div className="relative h-16 w-13 min-w-[52px] overflow-hidden bg-night-raised">
                    <Image src={item.image} alt={item.name} fill sizes="52px" className="object-cover" />
                    <span className="absolute -top-0 -right-0 bg-gold text-night text-[9px] font-bold h-4 w-4 flex items-center justify-center">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-gold">
                      {item.brand}
                    </p>
                    <p className="text-sm line-clamp-1">{item.name}</p>
                    <p className="text-xs text-sand">{item.ml} ml</p>
                  </div>
                  <p className="text-sm tabular-nums">
                    {formatPrice(item.price * item.qty)}
                  </p>
                </li>
              ))}
            </ul>
            <dl className="space-y-3 text-sm border-t border-line-soft pt-5">
              <div className="flex justify-between">
                <dt className="text-ivory-muted">Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ivory-muted">Shipping</dt>
                <dd className="tabular-nums">
                  {shipping === 0 ? <span className="text-gold">Free</span> : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between items-baseline pt-2">
                <dt className="text-ivory-muted">Total</dt>
                <dd className="font-display text-2xl tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-5 text-[11px] text-sand text-center leading-relaxed px-4">
            This is a demonstration checkout — no payment will be taken and no
            card details leave your browser.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  id,
  error,
  icon,
  ...props
}: {
  label: string;
  id: string;
  error?: string;
  icon?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="label-lux">
        {label} <span className="text-gold" aria-hidden>*</span>
      </label>
      <div className="relative">
        <input
          id={id}
          className={`input-lux ${error ? "input-error" : ""} ${icon ? "!pr-11" : ""}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        {icon && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            {icon}
          </span>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
