"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Github, Linkedin, Twitter, Youtube, Facebook, Mail, Phone, MapPin } from "lucide-react";

function Setting({ keyName }: { keyName: string }) {
  const v = useQuery(api.settings.get, { key: keyName });
  return v as string | null;
}

export function SiteFooter() {
  const email = useQuery(api.settings.get, { key: "contactEmail" });
  const phone = useQuery(api.settings.get, { key: "contactPhone" });
  const address = useQuery(api.settings.get, { key: "contactAddress" });

  return (
    <footer className="mt-24 border-t border-ink-100 bg-ink-50/50">
      <div className="container-x py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-accent-600 text-white text-sm">GV</span>
              <span>Global Voices Summit</span>
            </div>
            <p className="mt-3 text-sm text-ink-500 max-w-xs">
              Two days of cross-border dialogue, policy, and partnership shaping the next decade of regional cooperation.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900">Site</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink-600">
              <li><a href="/" className="hover:text-ink-900">Home</a></li>
              <li><a href="/about/team" className="hover:text-ink-900">Team</a></li>
              <li><a href="/about/agenda" className="hover:text-ink-900">Agenda</a></li>
              <li><a href="/#speakers" className="hover:text-ink-900">Speakers</a></li>
              <li><a href="/#engage" className="hover:text-ink-900">Engage</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900">Resources</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink-600">
              <li><a href="/media/books" className="hover:text-ink-900">Books</a></li>
              <li><a href="/media/research" className="hover:text-ink-900">Research</a></li>
              <li><a href="/media/reports" className="hover:text-ink-900">Reports</a></li>
              <li><a href="/media/videos" className="hover:text-ink-900">Videos & Images</a></li>
              <li><a href="/media/articles" className="hover:text-ink-900">Articles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink-600">
              {email ? <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-ink-400" />{email}</li> : null}
              {phone ? <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-ink-400" />{phone}</li> : null}
              {address ? <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-ink-400" />{address}</li> : null}
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <SocialIcon icon={Twitter} k="socialTwitter" />
              <SocialIcon icon={Linkedin} k="socialLinkedIn" />
              <SocialIcon icon={Youtube} k="socialYouTube" />
              <SocialIcon icon={Facebook} k="socialFacebook" />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-ink-100 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs text-ink-500">© {new Date().getFullYear()} Global Voices Summit. All rights reserved.</p>
          <p className="text-xs text-ink-500">Built with Next.js · Convex · Stripe</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon, k }: { icon: React.ComponentType<{ className?: string }>; k: string }) {
  const url = useQuery(api.settings.get, { key: k });
  if (!url) return null;
  return (
    <a href={url as string} target="_blank" rel="noreferrer" className="text-ink-400 hover:text-ink-700">
      <Icon className="h-5 w-5" />
    </a>
  );
}