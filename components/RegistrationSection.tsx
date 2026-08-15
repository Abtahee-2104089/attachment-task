"use client";

import { useState, FormEvent } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CheckCircle2, Loader2 } from "lucide-react";

type AttendingAs = "Delegate" | "Audience" | "Researcher-Speaker";

export function RegistrationSection() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [attendingAs, setAttendingAs] = useState<AttendingAs>("Delegate");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const create = useMutation(api.registrations.create);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!firstName.trim()) next.firstName = "First name is required";
    if (!lastName.trim()) next.lastName = "Last name is required";
    if (!email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email";
    if (!whatsapp.trim()) next.whatsapp = "WhatsApp number is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      // 1) Persist server-side via Convex (gives organisers a backup record).
      await create({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        organisation: organisation.trim() || undefined,
        attendingAs,
      });

      // 2) Forward to Google Form as the primary capture (orgs use Sheets to track).
      //    TODO: replace with real Google Form endpoint
      const formUrl = process.env.NEXT_PUBLIC_REGISTRATION_FORM_URL;
      if (formUrl && !formUrl.includes("FORM_ID")) {
        const params = new URLSearchParams();
        params.set("entry.000000_first", firstName);
        params.set("entry.000000_last", lastName);
        params.set("entry.000000_email", email);
        params.set("entry.000000_whatsapp", whatsapp);
        params.set("entry.000000_org", organisation);
        params.set("entry.000000_role", attendingAs);
        await fetch(formUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: params.toString(),
        }).catch(() => null);
      }

      setSubmitted(true);
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="register" className="container-x py-20">
        <div className="card card-pad max-w-2xl mx-auto text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-2xl font-bold text-ink-900">You're registered</h2>
          <p className="mt-2 text-ink-500">
            Thanks, {firstName}. We've sent a confirmation to <strong>{email}</strong>. We'll be in
            touch with logistics closer to the event.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="container-x py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div>
          <span className="eyebrow">Register</span>
          <h2 className="section-title mt-3">Reserve your seat</h2>
          <p className="section-lead">
            Registration is free for delegates. Choose how you'll join us and we'll be in touch with
            access details.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink-600">
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-500" /><span><strong>Delegate</strong> — full two-day access, working groups, and outputs.</span></li>
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-500" /><span><strong>Audience</strong> — livestream access and on-demand recordings.</span></li>
            <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-500" /><span><strong>Researcher-Speaker</strong> — apply for a slot in one of the working groups.</span></li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="card card-pad space-y-4" noValidate>
          <div className="grid grid-cols-2 gap-4">
            <Field label="First name *" error={errors.firstName}>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="input"
                autoComplete="given-name"
              />
            </Field>
            <Field label="Last name *" error={errors.lastName}>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="input"
                autoComplete="family-name"
              />
            </Field>
          </div>
          <Field label="Email *" error={errors.email}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              autoComplete="email"
            />
          </Field>
          <Field label="WhatsApp number *" error={errors.whatsapp}>
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="input"
              placeholder="+254 700 000 000"
              autoComplete="tel"
            />
          </Field>
          <Field label="Organisation (optional)">
            <input
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              className="input"
              autoComplete="organization"
            />
          </Field>
          <Field label="Attending as *">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(["Delegate", "Audience", "Researcher-Speaker"] as AttendingAs[]).map((opt) => (
                <label
                  key={opt}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${
                    attendingAs === opt ? "border-accent-500 bg-accent-50 text-accent-700" : "border-ink-200 text-ink-700 hover:border-ink-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="attendingAs"
                    value={opt}
                    checked={attendingAs === opt}
                    onChange={() => setAttendingAs(opt)}
                    className="sr-only"
                  />
                  <span className={`h-2 w-2 rounded-full ${attendingAs === opt ? "bg-accent-600" : "bg-ink-300"}`} />
                  {opt}
                </label>
              ))}
            </div>
          </Field>

          {errors.form && (
            <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {errors.form}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Register"}
          </button>
          <p className="text-xs text-ink-400">
            By registering you agree to receive event communications. We never share your details.
          </p>
        </form>
      </div>

      <style jsx global>{`
        .input {
          @apply w-full rounded-md border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 placeholder-ink-300 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-200;
        }
      `}</style>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-ink-600">{label}</label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}