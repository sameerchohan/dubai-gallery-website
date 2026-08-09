"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CreditCard, Store, Truck } from "lucide-react";

const SETTINGS_KEY = "dg-admin-settings-v1";

interface Settings {
  storeName: string;
  supportEmail: string;
  phone: string;
  currency: string;
  freeShippingThreshold: number;
  shippingFee: number;
  stripePublishableKey: string;
  codEnabled: boolean;
}

const defaults: Settings = {
  storeName: "Dubai Gallery Perfumery",
  supportEmail: "hello@dubaigalleryhouston.com",
  phone: "(713) 555-0199",
  currency: "USD",
  freeShippingThreshold: 100,
  shippingFee: 10,
  stripePublishableKey: "pk_test_••••••••••••••••",
  codEnabled: true,
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>(defaults);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) setSettings({ ...defaults, ...JSON.parse(raw) });
    } catch {
      // keep defaults
    }
  }, []);

  const save = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setSettings((s) => ({ ...s, [key]: value }));

  return (
    <div className="space-y-7 max-w-3xl">
      <header>
        <h1 className="font-display text-3xl font-medium">Settings</h1>
        <p className="text-sm text-sand mt-1.5">
          Storefront, delivery and payment configuration.
        </p>
      </header>

      {/* Store */}
      <section className="glass-card p-7 space-y-5">
        <div className="flex items-center gap-3 mb-1">
          <Store size={17} className="text-gold" strokeWidth={1.5} />
          <h2 className="font-display text-lg">Storefront</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="s-name" className="label-lux">Store name</label>
            <input
              id="s-name"
              value={settings.storeName}
              onChange={(e) => set("storeName", e.target.value)}
              className="input-lux"
            />
          </div>
          <div>
            <label htmlFor="s-currency" className="label-lux">Currency</label>
            <select
              id="s-currency"
              value={settings.currency}
              onChange={(e) => set("currency", e.target.value)}
              className="input-lux cursor-pointer"
            >
              {["USD", "CAD", "EUR", "MXN"].map((c) => (
                <option key={c} value={c} className="bg-night-soft">{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="s-email" className="label-lux">Support email</label>
            <input
              id="s-email"
              type="email"
              value={settings.supportEmail}
              onChange={(e) => set("supportEmail", e.target.value)}
              className="input-lux"
            />
          </div>
          <div>
            <label htmlFor="s-phone" className="label-lux">Phone</label>
            <input
              id="s-phone"
              type="tel"
              value={settings.phone}
              onChange={(e) => set("phone", e.target.value)}
              className="input-lux"
            />
          </div>
        </div>
      </section>

      {/* Delivery */}
      <section className="glass-card p-7 space-y-5">
        <div className="flex items-center gap-3 mb-1">
          <Truck size={17} className="text-gold" strokeWidth={1.5} />
          <h2 className="font-display text-lg">Delivery</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="s-threshold" className="label-lux">
              Free shipping above ($)
            </label>
            <input
              id="s-threshold"
              type="number"
              min={0}
              value={settings.freeShippingThreshold}
              onChange={(e) => set("freeShippingThreshold", Number(e.target.value))}
              className="input-lux tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="s-fee" className="label-lux">
              Standard shipping fee ($)
            </label>
            <input
              id="s-fee"
              type="number"
              min={0}
              value={settings.shippingFee}
              onChange={(e) => set("shippingFee", Number(e.target.value))}
              className="input-lux tabular-nums"
            />
          </div>
        </div>
      </section>

      {/* Payments */}
      <section className="glass-card p-7 space-y-5">
        <div className="flex items-center gap-3 mb-1">
          <CreditCard size={17} className="text-gold" strokeWidth={1.5} />
          <h2 className="font-display text-lg">Payments</h2>
        </div>
        <div>
          <label htmlFor="s-stripe" className="label-lux">
            Stripe publishable key
          </label>
          <input
            id="s-stripe"
            value={settings.stripePublishableKey}
            onChange={(e) => set("stripePublishableKey", e.target.value)}
            className="input-lux font-mono text-xs"
            placeholder="pk_live_…"
          />
          <p className="mt-2 text-[11px] text-sand leading-relaxed">
            Connect your Stripe account to accept live card payments. In sample
            mode this key is stored locally and never used.
          </p>
        </div>
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={settings.codEnabled}
            onChange={(e) => set("codEnabled", e.target.checked)}
            className="h-4 w-4 accent-[#c6a15b] cursor-pointer"
          />
          <span className="text-sm text-ivory-muted">
            Accept cash at showroom pickup
          </span>
        </label>
      </section>

      <div className="flex items-center gap-4">
        <button onClick={save} className="btn-gold cursor-pointer">
          Save Settings
        </button>
        <AnimatePresence>
          {saved && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-sm text-gold"
              role="status"
            >
              <Check size={15} /> Saved
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
