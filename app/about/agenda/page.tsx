"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Clock, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AgendaPage() {
  const days = useQuery(api.programme.listDays);
  const sessions = useQuery(api.programme.listSessions);
  const dayList = days ?? [];
  const sessionList = sessions ?? [];

  return (
    <div className="container-x py-16">
      <span className="eyebrow">Programme</span>
      <h1 className="section-title mt-3">Two-day agenda</h1>
      <p className="section-lead">
        Plenary sessions, working groups, regional spotlights, and a closing plenary that adopts the
        Summit Resolution, 5-Year Plan, and Partnership Framework.
      </p>

      <div className="mt-10 space-y-12">
        {dayList.length === 0
          ? Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="card animate-pulse h-48" />
            ))
          : dayList.map((d) => {
              const daySessions = sessionList
                .filter((s) => s.dayId === d._id)
                .sort((a, b) => a.order - b.order);
              return (
                <section key={d._id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-100 pb-3">
                    <h2 className="text-xl font-semibold text-ink-900">
                      Day {d.day} · <span className="text-ink-500">{d.title}</span>
                    </h2>
                    <span className="text-sm text-ink-500">{d.date}</span>
                  </div>
                  <ol className="mt-5 space-y-3">
                    {daySessions.map((s) => (
                      <li key={s._id} className="card card-pad">
                        <div className="flex flex-wrap items-start gap-4">
                          <div className="w-32 shrink-0">
                            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                              <Clock className="h-4 w-4 text-accent-500" />
                              {s.startTime}–{s.endTime}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-base font-semibold text-ink-900">{s.title}</h3>
                            <p className="mt-1 text-sm text-ink-500">{s.description}</p>
                            {s.speakerNames.length > 0 && (
                              <p className="mt-2 text-xs text-ink-600">
                                <span className="font-medium">Speakers:</span> {s.speakerNames.join(", ")}
                              </p>
                            )}
                            <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink-500">
                              <MapPin className="h-3 w-3" />
                              {s.location}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
      </div>
    </div>
  );
}