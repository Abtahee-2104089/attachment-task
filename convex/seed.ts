import { internalMutation } from "./_generated/server";

// Demo seed — populates every table with realistic placeholder content.
// Run from the Convex dashboard or with `npx convex run seed:run`.
export const run = internalMutation({
  args: {},
  handler: async (ctx) => {
    // ── Settings ────────────────────────────────────────────────
    const settings: Array<{ key: string; value: unknown }> = [
      { key: "eventDate", value: "2026-11-12T09:00:00.000Z" },
      { key: "eventEndDate", value: "2026-11-13T17:00:00.000Z" },
      { key: "eventLocation", value: "Hybrid · Nairobi, Kenya & Online" },
      { key: "eventFormat", value: "Hybrid (In-person + Livestream)" },
      { key: "heroTitle", value: "Global Voices Summit 2026" },
      { key: "heroTagline", value: "Two days of cross-border dialogue, policy, and partnership shaping the next decade of regional cooperation." },
      { key: "contactEmail", value: "hello@summit2026.example" },
      { key: "contactPhone", value: "+254 700 000 000" },
      { key: "contactAddress", value: "Summit Secretariat, P.O. Box 1234, Nairobi, Kenya" },
      { key: "socialTwitter", value: "https://twitter.com/summit2026" },
      { key: "socialLinkedIn", value: "https://linkedin.com/company/summit2026" },
      { key: "socialYouTube", value: "https://youtube.com/@summit2026" },
      { key: "socialFacebook", value: "https://facebook.com/summit2026" },
    ];
    for (const s of settings) {
      const existing = await ctx.db.query("settings").withIndex("by_key", (q) => q.eq("key", s.key)).first();
      if (existing) await ctx.db.patch(existing._id, { value: s.value });
      else await ctx.db.insert("settings", s);
    }

    // ── Why Cards ──────────────────────────────────────────────
    const whyCards = [
      { icon: "Globe2", heading: "Cross-border collaboration", description: "Convening decision-makers across the region to align on shared priorities and unlock joint action." },
      { icon: "Lightbulb", heading: "Evidence-led policy", description: "Translating research into actionable frameworks that governments, civil society, and the private sector can adopt." },
      { icon: "Users", heading: "Inclusive partnerships", description: "Centring youth, women, and grassroots voices in every conversation to ensure durable, equitable outcomes." },
    ];
    if ((await ctx.db.query("whyCards").collect()).length === 0) {
      for (let i = 0; i < whyCards.length; i++) {
        await ctx.db.insert("whyCards", { ...whyCards[i], order: i });
      }
    }

    // ── Key Issues ─────────────────────────────────────────────
    const keyIssues = [
      { icon: "ShieldAlert", title: "Peace & Security", description: "Preventive diplomacy, conflict mediation, and cross-border cooperation frameworks." },
      { icon: "Leaf", title: "Climate Resilience", description: "Adaptation finance, just transition, and community-led environmental stewardship." },
      { icon: "Cpu", title: "Digital Inclusion", description: "Affordable connectivity, digital public infrastructure, and AI governance for the public good." },
      { icon: "GraduationCap", title: "Education & Skills", description: "Lifelong learning, regional mobility, and alignment between training and labour markets." },
      { icon: "HeartPulse", title: "Health Equity", description: "Pandemic preparedness, primary-care strengthening, and equitable access to medicines." },
      { icon: "Banknote", title: "Trade & Investment", description: "Removing non-tariff barriers, mobilising blended finance, and growing intra-regional trade." },
    ];
    if ((await ctx.db.query("keyIssues").collect()).length === 0) {
      for (let i = 0; i < keyIssues.length; i++) {
        await ctx.db.insert("keyIssues", { ...keyIssues[i], order: i });
      }
    }

    // ── Regional Focus ─────────────────────────────────────────
    const regional = [
      { region: "Horn of Africa", summary: "Climate-induced displacement, port access, and security cooperation.", issues: ["Drought resilience", "Maritime security", "Cross-border pastoralism"] },
      { region: "Great Lakes", summary: "Peace processes, mineral governance, and refugee returns.", issues: ["Peace dividends", "Critical minerals", "Durable solutions for refugees"] },
      { region: "Sahel", summary: "Counter-extremism, democratic governance, and adaptive agriculture.", issues: ["Community resilience", "Governance reform", "Agro-pastoral recovery"] },
      { region: "Southern Africa", summary: "Energy transition, regional value chains, and youth employment.", issues: ["Just energy transition", "Industrial policy", "Youth mobility"] },
    ];
    if ((await ctx.db.query("regionalFocus").collect()).length === 0) {
      for (let i = 0; i < regional.length; i++) {
        await ctx.db.insert("regionalFocus", { ...regional[i], order: i });
      }
    }

    // ── Speakers ───────────────────────────────────────────────
    const speakers = [
      { name: "Dr. Amina Okonkwo", title: "Director-General", organization: "Regional Development Council", bio: "Two decades of experience shaping continental policy on trade, climate, and security cooperation." },
      { name: "H.E. Joseph Mwangi", title: "Former Head of State", organization: "East African Community", bio: "Distinguished statesman who championed the regional integration treaty now spanning nine member states." },
      { name: "Prof. Layla Haddad", title: "Lead Researcher, Climate Adaptation", organization: "Pan-African University", bio: "Author of three landmark reports on adaptation finance and community-based resilience." },
      { name: "Mr. Karim Diallo", title: "CEO", organization: "Sahel Renewables Initiative", bio: "A serial entrepreneur scaling distributed solar across the Sahel, serving 4M+ households." },
      { name: "Dr. Sofia Romano", title: "Senior Economist", organization: "Continental Trade Bank", bio: "Specialist in regional value chains and the political economy of trade reform." },
      { name: "Ms. Nia Williams", title: "Youth Delegate", organization: "African Youth Climate Assembly", bio: "Negotiator and organiser representing 14 national youth climate assemblies across the region." },
    ];
    if ((await ctx.db.query("speakers").collect()).length === 0) {
      for (let i = 0; i < speakers.length; i++) {
        await ctx.db.insert("speakers", { ...speakers[i], featured: i < 4, order: i });
      }
    }

    // ── Team ───────────────────────────────────────────────────
    const team = [
      { name: "Sarah Kimani", role: "Executive Director", bio: "Former senior advisor at the Ministry of Foreign Affairs; leads strategy and partnerships." },
      { name: "David Osei", role: "Head of Programmes", bio: "Designs the summit agenda, speaker curation, and working-group outputs." },
      { name: "Mariam Yusuf", role: "Communications Lead", bio: "Leads media relations, content, and the summit's digital channels." },
      { name: "Tomás Ferreira", role: "Operations & Logistics", bio: "Runs venue, travel, and accessibility for in-person and online delegates." },
    ];
    if ((await ctx.db.query("team").collect()).length === 0) {
      for (let i = 0; i < team.length; i++) {
        await ctx.db.insert("team", { ...team[i], order: i });
      }
    }

    // ── Advisory Council ──────────────────────────────────────
    const advisory = [
      { name: "Prof. Wangari Maathai II", title: "Chair", organization: "Green Futures Council", bio: "Environmental policy luminary and convenor of the council's climate working group." },
      { name: "Sir Anthony Selwyn", title: "Member", organization: "Atlantic Peace Institute", bio: "Former UN mediator with deep experience in regional peace processes." },
      { name: "Dr. Ifeoma Eze", title: "Member", organization: "Continental Education Trust", bio: "Vocational training advocate and former minister of education." },
      { name: "Amb. Beatriz Costa", title: "Member", organization: "South Atlantic Dialogue", bio: "Veteran diplomat focused on regional integration and trade policy." },
    ];
    if ((await ctx.db.query("advisory").collect()).length === 0) {
      for (let i = 0; i < advisory.length; i++) {
        await ctx.db.insert("advisory", { ...advisory[i], order: i });
      }
    }

    // ── Programme: 2 days with sessions ────────────────────────
    if ((await ctx.db.query("programmeDays").collect()).length === 0) {
      const day1Id = await ctx.db.insert("programmeDays", { day: 1, date: "Thu · 12 Nov 2026", title: "Setting the Agenda", order: 0 });
      const day2Id = await ctx.db.insert("programmeDays", { day: 2, date: "Fri · 13 Nov 2026", title: "Action & Accountability", order: 1 });

      const d1Sessions = [
        { startTime: "09:00", endTime: "10:00", title: "Opening Ceremony", description: "Welcoming remarks and a keynote address on the state of regional cooperation.", speakerNames: ["H.E. Joseph Mwangi", "Dr. Amina Okonkwo"], location: "Plenary Hall" },
        { startTime: "10:30", endTime: "12:00", title: "Plenary: The Next Decade", description: "A high-level panel framing the five biggest questions facing the region.", speakerNames: ["Prof. Layla Haddad", "Dr. Sofia Romano"], location: "Plenary Hall" },
        { startTime: "13:00", endTime: "14:30", title: "Working Group A — Climate Resilience", description: "Tactical working session on adaptation finance delivery.", speakerNames: ["Prof. Layla Haddad"], location: "Room 2A" },
        { startTime: "13:00", endTime: "14:30", title: "Working Group B — Digital Public Infrastructure", description: "Designing interoperable digital ID and payment rails.", speakerNames: ["Dr. Amina Okonkwo"], location: "Room 2B" },
        { startTime: "15:00", endTime: "16:30", title: "Regional Spotlights", description: "Lightning talks from each of the four regional desks.", speakerNames: ["Mr. Karim Diallo", "Ms. Nia Williams"], location: "Plenary Hall" },
        { startTime: "17:00", endTime: "18:30", title: "Evening Reception", description: "Networking dinner with the advisory council and sponsors.", speakerNames: [], location: "Atrium" },
      ];
      for (let i = 0; i < d1Sessions.length; i++) {
        await ctx.db.insert("sessions", { ...d1Sessions[i], dayId: day1Id, order: i });
      }

      const d2Sessions = [
        { startTime: "09:00", endTime: "10:30", title: "Summit Resolution Drafting", description: "Reading and amendment of the draft Summit Resolution.", speakerNames: ["Dr. Amina Okonkwo", "Prof. Wangari Maathai II"], location: "Plenary Hall" },
        { startTime: "11:00", endTime: "12:30", title: "5-Year Plan Workshop", description: "Sequenced milestones, owners, and accountability frameworks.", speakerNames: ["Dr. Sofia Romano"], location: "Room 2A" },
        { startTime: "13:30", endTime: "15:00", title: "Partnership Framework", description: "How governments, multilaterals, and the private sector co-invest.", speakerNames: ["Mr. Karim Diallo"], location: "Room 2B" },
        { startTime: "15:30", endTime: "16:30", title: "Youth & Civil Society Caucus", description: "Closing recommendations from the youth and civil-society caucuses.", speakerNames: ["Ms. Nia Williams"], location: "Plenary Hall" },
        { startTime: "17:00", endTime: "17:30", title: "Closing & Adoption", description: "Adoption of the Resolution, 5-Year Plan, and Partnership Framework.", speakerNames: ["H.E. Joseph Mwangi"], location: "Plenary Hall" },
      ];
      for (let i = 0; i < d2Sessions.length; i++) {
        await ctx.db.insert("sessions", { ...d2Sessions[i], dayId: day2Id, order: i });
      }
    }

    // ── Partners ───────────────────────────────────────────────
    const partners = [
      { name: "Continental Trade Bank", tier: "platinum" as const },
      { name: "Pan-African University", tier: "platinum" as const },
      { name: "Green Futures Council", tier: "gold" as const },
      { name: "Sahel Renewables Initiative", tier: "gold" as const },
      { name: "Atlantic Peace Institute", tier: "gold" as const },
      { name: "Regional Development Council", tier: "silver" as const },
      { name: "South Atlantic Dialogue", tier: "silver" as const },
      { name: "Continental Education Trust", tier: "silver" as const },
      { name: "African Youth Climate Assembly", tier: "community" as const },
      { name: "Civic Tech Cooperative", tier: "community" as const },
      { name: "Open Data Lab", tier: "community" as const },
      { name: "Frontline Responders Network", tier: "community" as const },
    ];
    if ((await ctx.db.query("partners").collect()).length === 0) {
      for (let i = 0; i < partners.length; i++) {
        await ctx.db.insert("partners", { ...partners[i], order: i, url: "https://example.com" });
      }
    }

    // ── Donation tiers ─────────────────────────────────────────
    const tiers = [
      { label: "Small", amountCents: 2500, description: "Covers a delegate's livestream access and materials.", stripePaymentLink: "https://buy.stripe.com/test_small_replace_me" },
      { label: "Medium", amountCents: 10000, description: "Sponsors a youth delegate's in-person participation.", stripePaymentLink: "https://buy.stripe.com/test_medium_replace_me" },
      { label: "Large", amountCents: 50000, description: "Underwrites a working group's research and reporting.", stripePaymentLink: "https://buy.stripe.com/test_large_replace_me" },
      { label: "Custom", amountCents: 0, description: "Choose your own amount to support the summit's mission.", stripePaymentLink: "" },
    ];
    if ((await ctx.db.query("donationTiers").collect()).length === 0) {
      for (let i = 0; i < tiers.length; i++) {
        await ctx.db.insert("donationTiers", { ...tiers[i], order: i });
      }
    }

    // ── Engage cards ───────────────────────────────────────────
    const engage = [
      { icon: "Megaphone", heading: "Become an Amplifier", description: "Share the summit's livestream with your network and grow our reach.", ctaLabel: "Get the toolkit", ctaUrl: "#" },
      { icon: "Handshake", heading: "Partner with us", description: "We work with civil-society organisations, universities, and the private sector.", ctaLabel: "Talk to partnerships", ctaUrl: "#" },
      { icon: "Calendar", heading: "Volunteer", description: "Join a 200-strong volunteer corps across content, logistics, and accessibility.", ctaLabel: "Apply to volunteer", ctaUrl: "#" },
    ];
    if ((await ctx.db.query("engageCards").collect()).length === 0) {
      for (let i = 0; i < engage.length; i++) {
        await ctx.db.insert("engageCards", { ...engage[i], order: i });
      }
    }

    // ── Media items ────────────────────────────────────────────
    const media = [
      { category: "books" as const, title: "Regional Cooperation: A Reader", description: "A curated reader of foundational texts on cross-border governance.", publishedAt: "2025-09-01" },
      { category: "books" as const, title: "The Climate Decade", description: "Long-form essays from practitioners across the region.", publishedAt: "2026-01-15" },
      { category: "research" as const, title: "Mapping Adaptation Finance Flows", description: "Working paper quantifying who funds what — and where the gaps are.", publishedAt: "2026-03-10" },
      { category: "research" as const, title: "Digital Public Infrastructure Costing Study", description: "Comparative analysis of DPI rollout costs across five countries.", publishedAt: "2026-04-22" },
      { category: "reports" as const, title: "Annual Regional Outlook 2026", description: "The flagship annual assessment of progress against the 5-Year Plan.", publishedAt: "2026-02-01" },
      { category: "reports" as const, title: "Quarterly Peace & Security Brief", description: "Q3 brief on conflict drivers and mediation efforts.", publishedAt: "2025-10-05" },
      { category: "videos" as const, title: "Summit 2025 — Highlights", description: "90-second recap of last year's plenary sessions.", publishedAt: "2025-12-10" },
      { category: "videos" as const, title: "Working Group Previews", description: "Five short videos outlining this year's working-group priorities.", publishedAt: "2026-05-20" },
      { category: "articles" as const, title: "Why cross-border cooperation matters now", description: "Op-ed by the Summit's Executive Director.", publishedAt: "2026-06-01" },
      { category: "articles" as const, title: "Voices from the Youth Caucus", description: "Three young delegates on what this summit means to them.", publishedAt: "2026-07-12" },
    ];
    if ((await ctx.db.query("mediaItems").collect()).length === 0) {
      for (let i = 0; i < media.length; i++) {
        await ctx.db.insert("mediaItems", { ...media[i], order: i });
      }
    }

    // ── About pages ────────────────────────────────────────────
    const about = [
      { slug: "overview", title: "Overview", subtitle: "Why we convene, what we hope to achieve, and who shows up.", body: "The Global Voices Summit is a biennial gathering of heads of state, ministers, researchers, civil-society leaders, youth delegates, and the private sector. Over two days we set shared priorities, draft a Summit Resolution, and publish a 5-Year Plan with clear accountability frameworks.\n\nOur theory of change is straightforward: durable regional cooperation requires regular, well-prepared, well-attended convenings where commitments are made publicly and tracked openly. Every output of the Summit is published, every commitment has an owner, and every milestone is reviewed annually.", order: 0 },
      { slug: "resolution", title: "Summit Resolution", subtitle: "The headline commitments adopted at the closing plenary.", body: "The Summit Resolution is the single document adopted by consensus at the closing plenary. It commits signatories to a shared set of principles — peace, climate resilience, digital inclusion, education, health, and trade — and binds the Summit to publish annual progress reports.\n\nThe draft Resolution is published for public consultation four weeks before the Summit, with a written response to every formal comment. Once adopted, the Resolution is binding on the Summit's organs until superseded by a future Summit.", order: 1 },
      { slug: "five-year-plan", title: "5-Year Plan", subtitle: "Sequenced milestones, owners, and accountability.", body: "The 5-Year Plan translates the Summit Resolution into time-bound milestones. Each milestone has a named owner, a delivery date, and an accountability mechanism — usually a published progress report reviewed at the next Summit.\n\nThe 2026 Plan has 24 milestones across six thematic areas. The first year focuses on baseline-setting and stakeholder alignment; years two and three on policy and programme roll-out; years four and five on consolidation and review.", order: 2 },
      { slug: "partnership", title: "Partnership Framework", subtitle: "How we co-invest with governments, multilaterals, and the private sector.", body: "The Partnership Framework sets out how the Summit co-invests with its partners. It distinguishes between three partner types — implementation partners, knowledge partners, and convening partners — and the corresponding obligations and benefits of each.\n\nIt also formalises the safeguards the Summit applies to every partnership: human-rights due diligence, transparency of funding sources, and a published register of all gifts, grants, and sponsorships above a public threshold.", order: 3 },
    ];
    for (const a of about) {
      const existing = await ctx.db.query("aboutPages").withIndex("by_slug", (q) => q.eq("slug", a.slug)).first();
      if (existing) await ctx.db.patch(existing._id, a);
      else await ctx.db.insert("aboutPages", a);
    }
  },
});