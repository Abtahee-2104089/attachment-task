"use client";

import { useState } from "react";
import {
  Calendar, Image as ImageIcon, HandHeart, Users, ShieldCheck, Handshake,
  ListChecks, Megaphone, Mic2, BookOpen, Newspaper, FileText, Settings, MapPin,
} from "lucide-react";
import { SettingsPanel } from "./panels/SettingsPanel";
import { SpeakersPanel } from "./panels/SpeakersPanel";
import { TeamPanel } from "./panels/TeamPanel";
import { AdvisoryPanel } from "./panels/AdvisoryPanel";
import { ProgrammePanel } from "./panels/ProgrammePanel";
import { PartnersPanel } from "./panels/PartnersPanel";
import { DonationsPanel } from "./panels/DonationsPanel";
import { WhyPanel } from "./panels/WhyPanel";
import { KeyIssuesPanel } from "./panels/KeyIssuesPanel";
import { RegionalPanel } from "./panels/RegionalPanel";
import { EngagePanel } from "./panels/EngagePanel";
import { MediaPanel } from "./panels/MediaPanel";
import { AboutPanel } from "./panels/AboutPanel";

const TABS = [
  { id: "settings", label: "Event & Brand", icon: Settings },
  { id: "speakers", label: "Speakers", icon: Mic2 },
  { id: "team", label: "Organizing Team", icon: Users },
  { id: "advisory", label: "Advisory Council", icon: ShieldCheck },
  { id: "programme", label: "Programme", icon: Calendar },
  { id: "partners", label: "Partners", icon: Handshake },
  { id: "donations", label: "Donations", icon: HandHeart },
  { id: "why", label: "Why this Summit", icon: ListChecks },
  { id: "issues", label: "Key Issues", icon: ImageIcon },
  { id: "regional", label: "Regional Focus", icon: MapPin },
  { id: "engage", label: "Engage Cards", icon: Megaphone },
  { id: "media", label: "Media & Publications", icon: BookOpen },
  { id: "about", label: "About Pages", icon: Newspaper },
] as const;

export function AdminTabs() {
  const [tab, setTab] = useState<typeof TABS[number]["id"]>("settings");

  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
      <aside className="lg:sticky lg:top-20 self-start">
        <nav className="card p-2 flex lg:flex-col gap-1 overflow-x-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm whitespace-nowrap text-left ${
                  active ? "bg-accent-50 text-accent-700 font-semibold" : "text-ink-700 hover:bg-ink-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <section>
        {tab === "settings" && <SettingsPanel />}
        {tab === "speakers" && <SpeakersPanel />}
        {tab === "team" && <TeamPanel />}
        {tab === "advisory" && <AdvisoryPanel />}
        {tab === "programme" && <ProgrammePanel />}
        {tab === "partners" && <PartnersPanel />}
        {tab === "donations" && <DonationsPanel />}
        {tab === "why" && <WhyPanel />}
        {tab === "issues" && <KeyIssuesPanel />}
        {tab === "regional" && <RegionalPanel />}
        {tab === "engage" && <EngagePanel />}
        {tab === "media" && <MediaPanel />}
        {tab === "about" && <AboutPanel />}
      </section>
    </div>
  );
}