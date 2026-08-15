"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Heart, Loader2 } from "lucide-react";

type Tier = {
  _id: string;
  label: string;
  amountCents: number;
  description: string;
  stripePaymentLink?: string;
  stripePriceId?: string;
};

function fmt(amountCents: number) {
  if (amountCents === 0) return "Custom";
  return `$${(amountCents / 100).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export function DonateSection() {
  const tiers = useQuery(api.donations.list);
  const items = (tiers ?? []) as Tier[];
  const [custom, setCustom] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const donate = async (tier: Tier) => {
    setBusy(true);
    setFeedback(null);
    try {
      // Prefer pre-created Stripe Payment Link if configured.
      if (tier.stripePaymentLink) {
        window.location.href = tier.stripePaymentLink;
        return;
      }
      // Otherwise create a Checkout session via our API route.
      const amount = tier.amountCents > 0 ? tier.amountCents : Math.max(100, Math.round(parseFloat(custom || "0") * 100));
      if (!amount || amount < 100) {
        setFeedback("Please enter an amount of at least $1.");
        setBusy(false);
        return;
      }
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountCents: amount,
          label: tier.label,
          // TODO: replace with live Stripe keys
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setFeedback("Unable to start checkout. Please try again.");
    } catch {
      setFeedback("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="donate" className="bg-gradient-to-b from-ink-50 to-white py-20">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">Support the summit</span>
          <h2 className="section-title mt-3">Make the summit possible</h2>
          <p className="section-lead">
            Your contribution underwrites delegate participation, working-group research, and the
            publication of every output.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-4">
          {items.length === 0
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card card-pad animate-pulse h-48" />
              ))
            : items.map((t) => (
                <div
                  key={t._id}
                  className="card card-pad flex flex-col hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent-600">{t.label}</span>
                    <Heart className="h-4 w-4 text-gold-500" />
                  </div>
                  <div className="mt-3 text-3xl font-bold text-ink-900">{fmt(t.amountCents)}</div>
                  <p className="mt-2 text-sm text-ink-500 flex-1">{t.description}</p>
                  {t.amountCents === 0 && (
                    <div className="mt-3">
                      <label className="sr-only" htmlFor={`amount-${t._id}`}>Amount</label>
                      <div className="flex items-center rounded-md border border-ink-200 focus-within:border-accent-500">
                        <span className="px-3 text-ink-400">$</span>
                        <input
                          id={`amount-${t._id}`}
                          type="number"
                          min={1}
                          value={custom}
                          onChange={(e) => setCustom(e.target.value)}
                          placeholder="Enter amount"
                          className="w-full bg-transparent py-2 pr-3 text-sm focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                  <button
                    onClick={() => donate(t)}
                    disabled={busy}
                    className="mt-4 btn-donate disabled:opacity-60"
                  >
                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Donate"}
                  </button>
                </div>
              ))}
        </div>

        {feedback && (
          <p className="mt-6 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {feedback}
          </p>
        )}

        <p className="mt-6 text-xs text-ink-400">
          Payments are processed via Stripe Checkout.{" "}
          {/* TODO: replace with live Stripe keys */}
          Test-mode keys are wired up for the demo.
        </p>
      </div>
    </section>
  );
}