"use client";

import { useEffect, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ArrowRight, Calendar, MapPin, Radio } from "lucide-react";

function useCountdown(target: string | null | undefined) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!target) return null;
  const diff = new Date(target).getTime() - now;
  if (Number.isNaN(diff)) return null;
  if (diff <= 0) return { ended: true as const };
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { ended: false as const, days, hours, minutes, seconds };
}

export function Hero() {
  const title = useQuery(api.settings.get, { key: "heroTitle" });
  const tagline = useQuery(api.settings.get, { key: "heroTagline" });
  const eventDate = useQuery(api.settings.get, { key: "eventDate" });
  const eventLocation = useQuery(api.settings.get, { key: "eventLocation" });
  const eventFormat = useQuery(api.settings.get, { key: "eventFormat" });

  const countdown = useCountdown(eventDate as string | null);
  const dateLabel = eventDate ? new Date(eventDate as string).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) : "TBA";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25),transparent_60%)]" />
      <div className="relative container-x py-24 md:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-accent-200">
            <span className="h-2 w-2 rounded-full bg-accent-400 animate-pulse" />
            12–13 November 2026
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            {(title as string) ?? "Global Voices Summit 2026"}
          </h1>
          <p className="mt-5 text-lg md:text-xl text-ink-200 max-w-2xl">
            {(tagline as string) ?? "Two days of cross-border dialogue, policy, and partnership shaping the next decade of regional cooperation."}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#register" className="btn-primary">
              Register Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#donate" className="btn-donate">Donate</a>
          </div>

          {/* Countdown */}
          <div className="mt-12 inline-flex rounded-xl border border-white/10 bg-white/5 p-2">
            {countdown && !countdown.ended ? (
              <div className="grid grid-cols-4 gap-2">
                <Cell label="Days" value={countdown.days} />
                <Cell label="Hours" value={countdown.hours} />
                <Cell label="Minutes" value={countdown.minutes} />
                <Cell label="Seconds" value={countdown.seconds} />
              </div>
            ) : countdown?.ended ? (
              <div className="px-4 py-3 text-sm text-accent-200">The summit is now in session.</div>
            ) : (
              <div className="px-4 py-3 text-sm text-ink-300">Countdown loading…</div>
            )}
          </div>
        </div>

        {/* Key-info bar */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <KeyInfo icon={Calendar} label="Dates" value={dateLabel} />
          <KeyInfo icon={MapPin} label="Location" value={(eventLocation as string) ?? "TBA"} />
          <KeyInfo icon={Radio} label="Format" value={(eventFormat as string) ?? "Hybrid"} />
        </div>
      </div>
    </section>
  );
}

function Cell({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-[72px] rounded-lg bg-white/5 px-3 py-2 text-center">
      <div className="text-2xl md:text-3xl font-bold tabular-nums text-white">
        {String(value).padStart(2, "0")}
      </div>
      <div className="mt-0.5 text-[10px] uppercase tracking-widest text-ink-300">{label}</div>
    </div>
  );
}

function KeyInfo({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
      <Icon className="h-5 w-5 text-accent-300" />
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-300">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}