"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";

type Day = { _id: Id<"programmeDays">; day: number; date: string; title: string; order: number };
type Session = { _id: Id<"sessions">; dayId: Id<"programmeDays">; startTime: string; endTime: string; title: string; description: string; speakerNames: string[]; location: string; order: number };

export function ProgrammePanel() {
  const days = useQuery(api.programme.listDays) as Day[] | undefined;
  const sessions = useQuery(api.programme.listSessions) as Session[] | undefined;

  const createDay = useMutation(api.programme.createDay);
  const updateDay = useMutation(api.programme.updateDay);
  const removeDay = useMutation(api.programme.removeDay);

  const createSession = useMutation(api.programme.createSession);
  const updateSession = useMutation(api.programme.updateSession);
  const removeSession = useMutation(api.programme.removeSession);

  const [newDay, setNewDay] = useState({ day: 1, date: "", title: "", order: 0 });

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-lg font-semibold">Programme days</h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_80px_auto] gap-3">
          <input className="input" placeholder="Day #" type="number" value={newDay.day} onChange={(e) => setNewDay({ ...newDay, day: Number(e.target.value) })} />
          <input className="input" placeholder="Date label (e.g. Thu · 12 Nov)" value={newDay.date} onChange={(e) => setNewDay({ ...newDay, date: e.target.value })} />
          <input className="input" placeholder="Day title" value={newDay.title} onChange={(e) => setNewDay({ ...newDay, title: e.target.value })} />
          <input className="input" placeholder="Order" type="number" value={newDay.order} onChange={(e) => setNewDay({ ...newDay, order: Number(e.target.value) })} />
          <button className="btn-primary" onClick={async () => { await createDay(newDay); setNewDay({ day: 1, date: "", title: "", order: 0 }); }}>
            <Plus className="h-4 w-4" /> Add day
          </button>
        </div>

        <ul className="mt-5 divide-y divide-ink-100">
          {(days ?? []).map((d) => (
            <li key={d._id} className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium">Day {d.day} · {d.title}</p>
                <p className="text-xs text-ink-500">{d.date}</p>
              </div>
              <button className="btn-ghost text-rose-600 px-2" onClick={async () => { if (confirm("Delete day and all its sessions?")) await removeDay({ id: d._id }); }}>
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {(days ?? []).map((d) => {
        const daySessions = (sessions ?? []).filter((s) => s.dayId === d._id).sort((a, b) => a.order - b.order);
        return (
          <div key={d._id} className="card p-6">
            <h3 className="text-base font-semibold">Sessions — Day {d.day}</h3>
            <SessionEditor
              dayId={d._id}
              session={null}
              order={daySessions.length}
              onSave={async (draft) => {
                await createSession({ ...(draft as Omit<Session, "_id">), dayId: d._id });
              }}
            />
            <ul className="mt-4 space-y-2">
              {daySessions.map((s, i) => (
                <SessionEditor
                  key={s._id}
                  dayId={d._id}
                  session={s}
                  order={i}
                  onSave={async (draft) => { await updateSession({ ...(draft as Session), id: s._id }); }}
                  onRemove={async () => { await removeSession({ id: s._id }); }}
                />
              ))}
            </ul>
          </div>
        );
      })}

      <style jsx global>{`
        .input {
          @apply rounded-md border border-ink-200 px-3 py-2 text-sm;
        }
      `}</style>
    </div>
  );
}

function SessionEditor({
  dayId,
  session,
  order,
  onSave,
  onRemove,
}: {
  dayId: Id<"programmeDays">;
  session: Session | null;
  order: number;
  onSave: (draft: Omit<Session, "_id">) => Promise<void>;
  onRemove?: () => Promise<void>;
}) {
  const [startTime, setStart] = useState(session?.startTime ?? "");
  const [endTime, setEnd] = useState(session?.endTime ?? "");
  const [title, setTitle] = useState(session?.title ?? "");
  const [description, setDesc] = useState(session?.description ?? "");
  const [speakers, setSpeakers] = useState(session?.speakerNames.join(", ") ?? "");
  const [location, setLocation] = useState(session?.location ?? "");

  return (
    <li className="rounded-lg border border-ink-100 p-3">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
        <input className="input" placeholder="Start" value={startTime} onChange={(e) => setStart(e.target.value)} />
        <input className="input" placeholder="End" value={endTime} onChange={(e) => setEnd(e.target.value)} />
        <input className="input md:col-span-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="input" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <button className="btn-primary" onClick={async () => {
          await onSave({
            dayId,
            startTime,
            endTime,
            title,
            description,
            speakerNames: speakers.split(",").map((s) => s.trim()).filter(Boolean),
            location,
            order,
          });
        }}>
          <Save className="h-4 w-4" />
        </button>
      </div>
      <textarea
        className="mt-2 w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
        rows={2}
        placeholder="Description"
        value={description}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        className="mt-2 w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
        placeholder="Speakers (comma-separated)"
        value={speakers}
        onChange={(e) => setSpeakers(e.target.value)}
      />
      {onRemove && (
        <button className="mt-2 text-xs text-rose-600 hover:underline" onClick={async () => { if (confirm("Delete session?")) await onRemove(); }}>
          Delete session
        </button>
      )}
    </li>
  );
}