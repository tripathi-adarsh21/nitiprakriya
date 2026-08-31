import React, { useState } from "react";
import {
  Bell, FileText, Mic, Search, ShieldCheck, BarChart3, Bot, Activity,
  CheckCircle2, Clock, AlertTriangle, MapPin, ChevronRight, Menu, X,
  Users, TrendingUp, Sparkles, Workflow, FileSearch, GitBranch
} from "lucide-react";

/* ---------------------------------------------------------
   NITIPRAKRIYA — AI Administrative Intelligence Platform
   Single-file prototype. Dark, glassmorphic, premium gov-tech.
--------------------------------------------------------- */

const NAV = [
  { id: "landing", label: "Home" },
  { id: "citizen", label: "Citizen" },
  { id: "officer", label: "Officer" },
  { id: "admin", label: "Admin" },
  { id: "agents", label: "AI Agents" },
];

function Shell({ children, page, setPage }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#0a0d14] text-slate-100 font-sans relative overflow-x-hidden">
      {/* ambient gradient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl bg-[#0a0d14]/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage("landing")}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <span className="text-sm font-bold text-[#0a0d14]">नी</span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight">Nitiprakriya</p>
              <p className="text-[10px] text-slate-300 -mt-0.5 tracking-wide">नीतिप्रक्रिया · AI Governance</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => setPage(n.id)}
                className={`px-3.5 py-1.5 rounded-full text-sm transition-all ${
                  page === n.id
                    ? "bg-white/10 text-white shadow-inner"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm text-slate-300 hover:text-white transition">Sign in</button>
            <button className="text-sm font-medium px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-[#0a0d14] shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-shadow">
              Get Started
            </button>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-white/5 px-5 py-3 flex flex-col gap-1">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => { setPage(n.id); setOpen(false); }}
                className={`text-left px-3 py-2 rounded-lg text-sm ${
                  page === n.id ? "bg-white/10 text-white" : "text-slate-400"
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/5 mt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center">
                <span className="text-xs font-bold text-[#0a0d14]">नी</span>
              </div>
              <span className="font-semibold">Nitiprakriya</span>
            </div>
            <p className="text-slate-400 max-w-xs">
              An autonomous administrative intelligence layer connecting citizens,
              officers, and departments through transparent AI-driven workflows.
            </p>
          </div>
          {[
            { h: "Platform", items: ["Citizen Dashboard", "Officer Console", "Admin Control", "AI Agent Center"] },
            { h: "Resources", items: ["Policy Library", "API Docs", "Status", "Security"] },
            { h: "Government", items: ["Digital India", "Open Data", "RTI Portal", "Grievance Charter"] },
          ].map((col) => (
            <div key={col.h}>
              <p className="text-slate-200 font-medium mb-3">{col.h}</p>
              <ul className="space-y-2 text-slate-400">
                {col.items.map((i) => <li key={i} className="hover:text-slate-200 cursor-pointer transition">{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-400">
          <p>© 2026 Nitiprakriya · National Administrative Intelligence Initiative</p>
          <p>Built for transparency, accountability & speed.</p>
        </div>
      </footer>
    </div>
  );
}

/* ---------------- Shared UI primitives ---------------- */

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)] ${className}`}>
      {children}
    </div>
  );
}

function Badge({ children, tone = "default" }) {
  const tones = {
    default: "bg-white/8 text-slate-300",
    success: "bg-emerald-500/15 text-emerald-300",
    warning: "bg-amber-500/15 text-amber-300",
    danger: "bg-rose-500/15 text-rose-300",
    info: "bg-indigo-500/15 text-indigo-300",
  };
  return <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${tones[tone]}`}>{children}</span>;
}

function Stat({ label, value, delta, icon: Icon, tone = "amber" }) {
  const tones = {
    amber: "from-amber-400 to-orange-500",
    indigo: "from-indigo-400 to-violet-500",
    emerald: "from-emerald-400 to-teal-500",
    rose: "from-rose-400 to-pink-500",
  };
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${tones[tone]} flex items-center justify-center shadow-lg`}>
          <Icon size={16} className="text-[#0a0d14]" />
        </div>
        {delta && <span className="text-xs text-emerald-400">{delta}</span>}
      </div>
      <p className="text-2xl font-semibold tracking-tight">{value}</p>
      <p className="text-sm text-slate-400 mt-1">{label}</p>
    </Card>
  );
}

function SectionHeader({ eyebrow, title, sub }) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-2">{eyebrow}</p>}
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
      {sub && <p className="text-slate-400 mt-2 max-w-2xl">{sub}</p>}
    </div>
  );
}

/* ---------------- Landing Page ---------------- */

function Landing({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20 text-center relative">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-slate-300 mb-6">
          <Sparkles size={13} className="text-amber-400" />
          Autonomous Administrative Intelligence · v2.1
        </div>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Governance that
          <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent"> listens, routes,</span>
          <br /> and resolves — autonomously.
        </h1>
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-6">
          Nitiprakriya connects citizens, field officers, and department heads through
          a single AI layer that triages complaints, drafts policy guidance, and
          predicts escalation risk in real time.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <button onClick={() => setPage("citizen")} className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-[#0a0d14] font-medium shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition-transform">
            File a Complaint
          </button>
          <button onClick={() => setPage("admin")} className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition font-medium">
            View Admin Console
          </button>
        </div>

        {/* hero visual: live ops snapshot */}
        <div className="mt-16 relative max-w-5xl mx-auto">
          <Card className="p-4 sm:p-6 text-left">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-slate-300 font-medium">Live National Operations Snapshot</p>
              <Badge tone="success"><span className="inline-flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live</span></Badge>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Stat label="Active complaints" value="48,219" delta="+3.2%" icon={FileText} tone="amber" />
              <Stat label="AI-routed today" value="6,104" delta="+12%" icon={Bot} tone="indigo" />
              <Stat label="Avg. resolution" value="2.4 days" delta="-18%" icon={Clock} tone="emerald" />
              <Stat label="Trust score" value="86.4" delta="+1.1" icon={ShieldCheck} tone="rose" />
            </div>
          </Card>
          <div className="absolute -bottom-6 -left-6 hidden lg:block w-40 h-40 rounded-full bg-amber-500/10 blur-3xl" />
        </div>
      </section>

      {/* Problem statement */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <SectionHeader eyebrow="The Problem" title="Public grievance systems are slow, opaque, and disconnected" sub="Citizens file complaints into silos. Officers triage manually. Leadership sees data weeks too late." />
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { t: "No visibility", d: "Citizens wait weeks without status updates, leading to repeat filings and frustration.", icon: Search },
            { t: "Manual triage", d: "Officers spend hours sorting and prioritizing complaints instead of resolving them.", icon: Users },
            { t: "Reactive leadership", d: "Department heads only discover systemic issues after escalation, not before.", icon: AlertTriangle },
          ].map((c) => (
            <Card key={c.t} className="p-6">
              <c.icon size={20} className="text-amber-400 mb-3" />
              <p className="font-medium mb-1">{c.t}</p>
              <p className="text-sm text-slate-400">{c.d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <SectionHeader eyebrow="How Nitiprakriya Works" title="One pipeline, five autonomous agents" sub="Every complaint moves through an AI pipeline that classifies, routes, drafts responses, monitors risk, and audits outcomes." />
        <div className="grid sm:grid-cols-5 gap-4">
          {[
            { t: "Intake", d: "Citizen files via text, voice, or upload — multilingual NLP normalizes the request.", icon: Mic },
            { t: "Routing Agent", d: "Classifies department, urgency, and jurisdiction in under 2 seconds.", icon: GitBranch },
            { t: "Policy Agent", d: "Drafts response options grounded in relevant policy and precedent.", icon: FileSearch },
            { t: "Escalation Agent", d: "Predicts risk of delay-based escalation and flags high-risk cases.", icon: AlertTriangle },
            { t: "Audit Agent", d: "Logs every decision for transparency and post-resolution review.", icon: ShieldCheck },
          ].map((s, i) => (
            <Card key={s.t} className="p-5 relative">
              <p className="text-xs text-slate-400 mb-2">Step {i + 1}</p>
              <s.icon size={18} className="text-amber-400 mb-3" />
              <p className="font-medium text-sm mb-1">{s.t}</p>
              <p className="text-xs text-slate-400">{s.d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Core features */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <SectionHeader eyebrow="Core Features" title="Built for citizens, officers, and policymakers alike" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { t: "Voice & multilingual filing", d: "File complaints in 12+ Indian languages via voice or text.", icon: Mic, tone: "amber" },
            { t: "Real-time status tracking", d: "Live progress bars with SLA countdowns for every case.", icon: Activity, tone: "indigo" },
            { t: "AI policy guidance", d: "Conversational policy assistant grounded in official documents.", icon: Bot, tone: "emerald" },
            { t: "Officer priority queue", d: "AI-ranked case queue by urgency, SLA risk, and citizen impact.", icon: Workflow, tone: "rose" },
            { t: "Escalation prediction", d: "Forecasts which cases are likely to escalate before they do.", icon: TrendingUp, tone: "amber" },
            { t: "Department analytics", d: "Trust scores, heatmaps, and resolution benchmarks per department.", icon: BarChart3, tone: "indigo" },
          ].map((f) => (
            <Card key={f.t} className="p-6 hover:bg-white/[0.05] transition-colors">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${f.tone === "amber" ? "from-amber-400 to-orange-500" : f.tone === "indigo" ? "from-indigo-400 to-violet-500" : f.tone === "emerald" ? "from-emerald-400 to-teal-500" : "from-rose-400 to-pink-500"} flex items-center justify-center mb-4`}>
                <f.icon size={18} className="text-[#0a0d14]" />
              </div>
              <p className="font-medium mb-1">{f.t}</p>
              <p className="text-sm text-slate-400">{f.d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Impact metrics */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <SectionHeader eyebrow="Impact" title="Measured outcomes across pilot districts" />
        <div className="grid sm:grid-cols-4 gap-4">
          <Stat label="Resolution time reduced" value="−61%" icon={Clock} tone="emerald" />
          <Stat label="Citizen satisfaction" value="4.6 / 5" icon={Users} tone="amber" />
          <Stat label="Cases auto-routed correctly" value="94.2%" icon={Bot} tone="indigo" />
          <Stat label="Escalations prevented" value="12,840" icon={ShieldCheck} tone="rose" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <SectionHeader eyebrow="Testimonials" title="Trusted by officers and citizens alike" />
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { q: "I tracked my water supply complaint in real time — resolved in 2 days instead of 3 weeks.", n: "Anjali Verma", r: "Citizen, Lucknow" },
            { q: "The priority queue cut my triage time from two hours to fifteen minutes every morning.", n: "R. Subramaniam", r: "Field Officer, Chennai Zone 4" },
            { q: "The escalation risk dashboard helped us prevent three major public grievances last quarter.", n: "Dr. Meera Nair", r: "Joint Secretary, Urban Affairs" },
          ].map((t) => (
            <Card key={t.n} className="p-6">
              <p className="text-sm text-slate-300 leading-relaxed mb-4">"{t.q}"</p>
              <p className="text-sm font-medium">{t.n}</p>
              <p className="text-xs text-slate-400">{t.r}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <Card className="p-10 sm:p-16 text-center bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3">Bring autonomous governance to your district</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-6">Onboard your department in under a week. No infrastructure overhaul required.</p>
          <button onClick={() => setPage("citizen")} className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-[#0a0d14] font-medium shadow-lg shadow-orange-500/25">
            Request a Demo
          </button>
        </Card>
      </section>
    </div>
  );
}

/* ---------------- Citizen Dashboard ---------------- */

function Citizen() {
  const [tab, setTab] = useState("file");
  const tabs = [
    { id: "file", label: "File Complaint", icon: FileText },
    { id: "voice", label: "Voice Complaint", icon: Mic },
    { id: "track", label: "Track Status", icon: Activity },
    { id: "policy", label: "AI Policy Guidance", icon: Bot },
    { id: "notify", label: "Notifications", icon: Bell },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
      <SectionHeader eyebrow="Citizen Portal" title="Welcome back, Rohan" sub="Manage your complaints, track resolutions, and get instant policy guidance." />

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition ${tab === t.id ? "bg-gradient-to-r from-amber-400 to-orange-500 text-[#0a0d14] font-medium shadow-lg shadow-orange-500/20" : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/8"}`}>
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {tab === "file" && <FileComplaint />}
      {tab === "voice" && <VoiceComplaint />}
      {tab === "track" && <TrackStatus />}
      {tab === "policy" && <PolicyGuidance />}
      {tab === "notify" && <Notifications />}
    </div>
  );
}

function FileComplaint() {
  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <Card className="p-6 lg:col-span-2">
        <p className="font-medium mb-4">New Complaint</p>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Category</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40">
              <option>Water Supply</option>
              <option>Road & Infrastructure</option>
              <option>Sanitation</option>
              <option>Electricity</option>
              <option>Public Transport</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Location</label>
            <div className="relative">
              <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input placeholder="Sector 12, Ward 4, Varanasi" className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40" />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">Description</label>
            <textarea rows={4} placeholder="Describe the issue in detail..." className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40 resize-none" />
          </div>
          <button className="w-full py-3 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-[#0a0d14] font-medium shadow-lg shadow-orange-500/20">
            Submit Complaint
          </button>
        </div>
      </Card>
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Bot size={16} className="text-amber-400" />
          <p className="font-medium text-sm">AI Pre-Analysis</p>
        </div>
        <p className="text-xs text-slate-400 mb-4">Based on your draft, here's how the Routing Agent will classify this complaint.</p>
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Predicted department</span><Badge tone="info">Jal Nigam</Badge></div>
          <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Urgency</span><Badge tone="warning">Medium</Badge></div>
          <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Estimated resolution</span><span className="text-slate-200">3–4 days</span></div>
          <div className="flex justify-between items-center text-sm"><span className="text-slate-400">Similar past cases</span><span className="text-slate-200">214 resolved</span></div>
        </div>
      </Card>
    </div>
  );
}

function VoiceComplaint() {
  return (
    <Card className="p-10 text-center max-w-xl mx-auto">
      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-2xl shadow-orange-500/30 mb-5 relative">
        <div className="absolute inset-0 rounded-full bg-amber-400/30 animate-ping" />
        <Mic size={28} className="text-[#0a0d14] relative" />
      </div>
      <p className="font-medium mb-1">Tap to speak your complaint</p>
      <p className="text-sm text-slate-400 mb-6">Supports Hindi, English, and 10+ regional languages. Nitiprakriya transcribes and classifies automatically.</p>
      <Card className="p-4 text-left bg-white/[0.02]">
        <p className="text-xs text-slate-400 mb-1">Live transcript</p>
        <p className="text-sm text-slate-300">"मेरे इलाके में तीन दिन से पानी की सप्लाई नहीं आ रही है, सेक्टर 12 वार्ड 4..."</p>
      </Card>
      <div className="grid grid-cols-3 gap-3 mt-5 text-left">
        {[["Language", "Hindi"], ["Confidence", "97.2%"], ["Category", "Water Supply"]].map(([k, v]) => (
          <div key={k} className="bg-white/5 rounded-lg p-3">
            <p className="text-[10px] text-slate-300 uppercase tracking-wide">{k}</p>
            <p className="text-sm font-medium mt-0.5">{v}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TrackStatus() {
  const complaints = [
    { id: "NPK-2026-08841", title: "No water supply – Sector 12", dept: "Jal Nigam", status: "In Progress", stage: 2, sla: "1d 4h left" },
    { id: "NPK-2026-08712", title: "Streetlight not working – MG Road", dept: "Electricity Board", status: "Resolved", stage: 4, sla: "Closed" },
    { id: "NPK-2026-08605", title: "Pothole near school entrance", dept: "PWD", status: "Escalated", stage: 3, sla: "Overdue" },
  ];
  const stages = ["Filed", "Routed", "In Progress", "Resolved"];
  return (
    <div className="space-y-4">
      {complaints.map((c) => (
        <Card key={c.id} className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <p className="font-medium text-sm">{c.title}</p>
              <p className="text-xs text-slate-400 mt-0.5">{c.id} · {c.dept}</p>
            </div>
            <Badge tone={c.status === "Resolved" ? "success" : c.status === "Escalated" ? "danger" : "warning"}>{c.status}</Badge>
          </div>
          <div className="flex items-center gap-1">
            {stages.map((s, i) => (
              <React.Fragment key={s}>
                <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${i < c.stage ? "bg-gradient-to-br from-amber-400 to-orange-500 text-[#0a0d14]" : i === c.stage ? "bg-white/10 ring-2 ring-amber-400/50 text-slate-200" : "bg-white/5 text-slate-400"}`}>
                    {i < c.stage ? <CheckCircle2 size={14} /> : i + 1}
                  </div>
                  <span className="text-[10px] text-slate-300 hidden sm:block">{s}</span>
                </div>
                {i < stages.length - 1 && <div className={`flex-1 h-0.5 rounded ${i < c.stage ? "bg-gradient-to-r from-amber-400 to-orange-500" : "bg-white/10"}`} />}
              </React.Fragment>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3">SLA: <span className={c.sla === "Overdue" ? "text-rose-400" : "text-slate-300"}>{c.sla}</span></p>
        </Card>
      ))}
    </div>
  );
}

function PolicyGuidance() {
  return (
    <Card className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <Bot size={18} className="text-amber-400" />
        <p className="font-medium">AI Policy Guidance</p>
      </div>
      <div className="space-y-4 mb-5">
        <div className="flex justify-end">
          <div className="bg-amber-400/15 text-amber-100 rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm max-w-md">
            What documents do I need for a new ration card in UP?
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-white/5 rounded-2xl rounded-tl-sm px-4 py-3 text-sm max-w-md space-y-2">
            <p>For a new ration card in Uttar Pradesh, you'll need:</p>
            <ul className="list-disc list-inside text-slate-300 space-y-1 text-xs">
              <li>Aadhaar card of all family members</li>
              <li>Proof of residence (utility bill / rent agreement)</li>
              <li>Passport-size photograph</li>
              <li>Income certificate (for BPL category)</li>
            </ul>
            <p className="text-xs text-slate-400">Source: UP Food & Civil Supplies Dept., Citizen Charter §3.2</p>
          </div>
        </div>
      </div>
      <div className="relative">
        <input placeholder="Ask about any government policy or process..." className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/40" />
        <button className="absolute right-1.5 top-1.5 w-9 h-9 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center">
          <ChevronRight size={16} className="text-[#0a0d14]" />
        </button>
      </div>
    </Card>
  );
}

function Notifications() {
  const items = [
    { t: "Your complaint NPK-2026-08841 has moved to 'In Progress'", time: "2h ago", tone: "info" },
    { t: "Officer assigned: R. Subramaniam (Jal Nigam, Zone 4)", time: "5h ago", tone: "default" },
    { t: "NPK-2026-08712 marked Resolved — please rate your experience", time: "1d ago", tone: "success" },
    { t: "NPK-2026-08605 escalated due to SLA breach", time: "2d ago", tone: "danger" },
  ];
  return (
    <div className="max-w-2xl mx-auto space-y-3">
      {items.map((n, i) => (
        <Card key={i} className="p-4 flex items-start gap-3">
          <div className="mt-0.5"><Bell size={15} className="text-amber-400" /></div>
          <div className="flex-1">
            <p className="text-sm text-slate-200">{n.t}</p>
            <p className="text-xs text-slate-400 mt-1">{n.time}</p>
          </div>
          <Badge tone={n.tone}>{n.tone === "danger" ? "Action" : n.tone === "success" ? "Done" : "Update"}</Badge>
        </Card>
      ))}
    </div>
  );
}

/* ---------------- Officer Dashboard ---------------- */

function Officer() {
  const cases = [
    { id: "NPK-2026-08841", title: "No water supply – Sector 12", priority: "High", sla: "1d 4h", ward: "Ward 4" },
    { id: "NPK-2026-08902", title: "Burst pipeline near Assi Ghat", priority: "Critical", sla: "6h", ward: "Ward 1" },
    { id: "NPK-2026-08755", title: "Low pressure complaint cluster", priority: "Medium", sla: "2d", ward: "Ward 7" },
    { id: "NPK-2026-08690", title: "Contaminated water report", priority: "High", sla: "1d", ward: "Ward 3" },
  ];
  const priorityTone = { Critical: "danger", High: "warning", Medium: "info", Low: "default" };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
      <SectionHeader eyebrow="Officer Console" title="Good morning, R. Subramaniam" sub="Jal Nigam · Zone 4 · 14 active cases assigned to you" />

      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <Stat label="Assigned cases" value="14" icon={FileText} tone="amber" />
        <Stat label="Resolved this week" value="9" delta="+22%" icon={CheckCircle2} tone="emerald" />
        <Stat label="Avg. response time" value="3.1h" delta="-9%" icon={Clock} tone="indigo" />
        <Stat label="SLA at risk" value="2" icon={AlertTriangle} tone="rose" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <Card className="p-5">
            <p className="font-medium mb-4">Priority Queue</p>
            <div className="space-y-2.5">
              {cases.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{c.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{c.id} · {c.ward}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Badge tone={priorityTone[c.priority]}>{c.priority}</Badge>
                    <span className="text-xs text-slate-400 w-12 text-right">{c.sla}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <p className="font-medium mb-4">Pending Actions</p>
            <div className="space-y-2.5">
              {[
                { t: "Review AI-drafted response for NPK-2026-08841", due: "Today, 5:00 PM" },
                { t: "Schedule field visit for Assi Ghat pipeline burst", due: "Today, 2:00 PM" },
                { t: "Approve resolution for NPK-2026-08599", due: "Tomorrow" },
              ].map((a, i) => (
                <label key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 cursor-pointer">
                  <input type="checkbox" className="accent-amber-400 w-4 h-4" />
                  <div className="flex-1">
                    <p className="text-sm">{a.t}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{a.due}</p>
                  </div>
                </label>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Bot size={16} className="text-amber-400" />
              <p className="font-medium text-sm">AI Summary Panel</p>
            </div>
            <p className="text-xs text-slate-400 mb-3">NPK-2026-08841</p>
            <p className="text-sm text-slate-300 leading-relaxed mb-3">
              Citizen reports no water supply for 3 days in Sector 12, Ward 4. 
              Cross-referencing with 6 similar reports in the same pincode suggests
              a localized pipeline issue rather than an isolated complaint.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs"><span className="text-slate-400">Recommended action</span><span className="text-slate-200">Dispatch maintenance crew</span></div>
              <div className="flex justify-between text-xs"><span className="text-slate-400">Escalation risk</span><Badge tone="warning">62%</Badge></div>
              <div className="flex justify-between text-xs"><span className="text-slate-400">Similar open cases</span><span className="text-slate-200">6 nearby</span></div>
            </div>
            <button className="w-full mt-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-[#0a0d14] text-sm font-medium">
              Generate Response Draft
            </button>
          </Card>

          <Card className="p-5">
            <p className="font-medium text-sm mb-3">Resolution Analytics</p>
            <div className="space-y-3">
              {[["This week", 9, 14], ["Last week", 11, 13], ["2 weeks ago", 8, 12]].map(([label, done, total]) => (
                <div key={label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">{label}</span>
                    <span className="text-slate-300">{done}/{total}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500" style={{ width: `${(done / total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Admin Dashboard ---------------- */

function Admin() {
  const depts = [
    { name: "Jal Nigam (Water)", score: 88, cases: 1240, trend: "up" },
    { name: "Electricity Board", score: 81, cases: 980, trend: "up" },
    { name: "PWD (Roads)", score: 67, cases: 1560, trend: "down" },
    { name: "Sanitation Dept.", score: 74, cases: 870, trend: "up" },
    { name: "Public Transport", score: 59, cases: 640, trend: "down" },
  ];
  const wards = [
    { w: "Ward 1", v: 82 }, { w: "Ward 2", v: 45 }, { w: "Ward 3", v: 67 }, { w: "Ward 4", v: 91 },
    { w: "Ward 5", v: 38 }, { w: "Ward 6", v: 55 }, { w: "Ward 7", v: 73 }, { w: "Ward 8", v: 29 },
  ];
  const heat = (v) => v > 75 ? "bg-rose-500" : v > 50 ? "bg-amber-500" : v > 30 ? "bg-indigo-500/70" : "bg-emerald-500/60";

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
      <SectionHeader eyebrow="Admin Control Center" title="District Performance Overview" sub="Real-time visibility across all departments and wards in Varanasi district." />

      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <Stat label="Overall trust score" value="86.4" delta="+1.1" icon={ShieldCheck} tone="emerald" />
        <Stat label="Total active cases" value="5,290" icon={FileText} tone="amber" />
        <Stat label="High escalation risk" value="34 cases" icon={AlertTriangle} tone="rose" />
        <Stat label="AI-resolved autonomously" value="1,802" delta="+15%" icon={Bot} tone="indigo" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <p className="font-medium mb-4">Department Performance</p>
          <div className="space-y-3">
            {depts.map((d) => (
              <div key={d.name} className="flex items-center gap-4">
                <div className="w-40 flex-shrink-0">
                  <p className="text-sm">{d.name}</p>
                  <p className="text-xs text-slate-400">{d.cases.toLocaleString()} cases</p>
                </div>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <div className={`h-full rounded-full ${d.score > 75 ? "bg-gradient-to-r from-emerald-400 to-teal-500" : d.score > 60 ? "bg-gradient-to-r from-amber-400 to-orange-500" : "bg-gradient-to-r from-rose-400 to-pink-500"}`} style={{ width: `${d.score}%` }} />
                </div>
                <div className="w-12 text-right text-sm font-medium">{d.score}</div>
                <TrendingUp size={14} className={d.trend === "up" ? "text-emerald-400" : "text-rose-400 rotate-90"} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck size={16} className="text-emerald-400" />
            <p className="font-medium text-sm">Trust Score Breakdown</p>
          </div>
          <div className="flex items-center justify-center my-4">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="url(#g1)" strokeWidth="10" strokeDasharray={`${86.4 * 2.64} 1000`} strokeLinecap="round" />
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-semibold">86.4</span>
                <span className="text-[10px] text-slate-300">/ 100</span>
              </div>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between"><span className="text-slate-400">Response timeliness</span><span>91</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Resolution quality</span><span>84</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Citizen satisfaction</span><span>86</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Process transparency</span><span>83</span></div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5">
        <Card className="p-5 lg:col-span-2">
          <p className="font-medium mb-4">Complaint Heatmap — Wards</p>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {wards.map((w) => (
              <div key={w.w} className="aspect-square rounded-lg flex flex-col items-center justify-center text-center border border-white/5" >
                <div className={`w-full h-full rounded-lg ${heat(w.v)} flex flex-col items-center justify-center`}>
                  <span className="text-xs font-bold text-[#0a0d14] drop-shadow-sm">{w.v}</span>
                  <span className="text-[9px] font-medium text-[#0a0d14]/80">{w.w}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" /> Low</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500/70" /> Moderate</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> High</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Critical</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Bot size={16} className="text-amber-400" />
            <p className="font-medium text-sm">AI Insights</p>
          </div>
          <div className="space-y-3">
            {[
              { t: "Ward 4 shows a 38% spike in water complaints — likely linked to a pipeline fault near Sector 12.", tone: "warning" },
              { t: "PWD's resolution score dropped 6 points this month — primarily driven by Ward 5 pothole backlog.", tone: "danger" },
              { t: "Sanitation Dept. trust score improved after deploying AI-routed scheduling for waste pickups.", tone: "success" },
            ].map((i, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <p className="text-xs text-slate-300 leading-relaxed">{i.t}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5 mt-5">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={16} className="text-rose-400" />
          <p className="font-medium text-sm">Escalation Risk Analysis — Top Cases</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-400 border-b border-white/5">
                <th className="pb-2 pr-4">Case ID</th>
                <th className="pb-2 pr-4">Department</th>
                <th className="pb-2 pr-4">Days open</th>
                <th className="pb-2 pr-4">Risk score</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                ["NPK-2026-08902", "Jal Nigam", "0.8", 91, "Critical"],
                ["NPK-2026-08605", "PWD", "6", 84, "High"],
                ["NPK-2026-08531", "Public Transport", "9", 78, "High"],
                ["NPK-2026-08477", "Electricity Board", "4", 65, "Medium"],
              ].map((r) => (
                <tr key={r[0]}>
                  <td className="py-2.5 pr-4 font-mono text-xs text-slate-300">{r[0]}</td>
                  <td className="py-2.5 pr-4 text-slate-300">{r[1]}</td>
                  <td className="py-2.5 pr-4 text-slate-400">{r[2]}</td>
                  <td className="py-2.5 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div className={`h-full rounded-full ${r[3] > 80 ? "bg-rose-500" : r[3] > 60 ? "bg-amber-500" : "bg-indigo-500"}`} style={{ width: `${r[3]}%` }} />
                      </div>
                      <span className="text-xs">{r[3]}</span>
                    </div>
                  </td>
                  <td className="py-2.5"><Badge tone={r[4] === "Critical" ? "danger" : r[4] === "High" ? "warning" : "info"}>{r[4]}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* ---------------- AI Agent Center ---------------- */

function AgentCenter() {
  const agents = [
    { name: "Routing Agent", desc: "Classifies and routes incoming complaints to the correct department and jurisdiction in real time.", icon: GitBranch, status: "Active", load: 78, tasks: "6,104 today", tone: "amber" },
    { name: "Policy Agent", desc: "Drafts response options and citizen guidance grounded in official policy documents and precedent.", icon: FileSearch, status: "Active", load: 64, tasks: "3,290 today", tone: "indigo" },
    { name: "Escalation Agent", desc: "Continuously scores open cases for escalation risk based on SLA, sentiment, and historical patterns.", icon: AlertTriangle, status: "Active", load: 52, tasks: "34 flagged", tone: "rose" },
    { name: "Analytics Agent", desc: "Aggregates department and ward-level data into trust scores, heatmaps, and trend reports.", icon: BarChart3, status: "Active", load: 41, tasks: "Refreshed 4m ago", tone: "emerald" },
    { name: "Audit Agent", desc: "Logs every automated decision with full reasoning trace for transparency and review.", icon: ShieldCheck, status: "Active", load: 29, tasks: "18,902 logged today", tone: "violet" },
  ];
  const toneMap = {
    amber: "from-amber-400 to-orange-500",
    indigo: "from-indigo-400 to-violet-500",
    rose: "from-rose-400 to-pink-500",
    emerald: "from-emerald-400 to-teal-500",
    violet: "from-violet-400 to-purple-500",
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
      <SectionHeader eyebrow="AI Agent Center" title="Autonomous agents currently running" sub="Five specialized agents work continuously across the platform. Each decision is logged and auditable." />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {agents.map((a) => (
          <Card key={a.name} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${toneMap[a.tone]} flex items-center justify-center shadow-lg`}>
                <a.icon size={20} className="text-[#0a0d14]" />
              </div>
              <Badge tone="success"><span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />{a.status}</span></Badge>
            </div>
            <p className="font-medium mb-1">{a.name}</p>
            <p className="text-sm text-slate-400 mb-4">{a.desc}</p>
            <div className="flex justify-between text-xs text-slate-400 mb-1.5">
              <span>System load</span><span>{a.load}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden mb-3">
              <div className={`h-full rounded-full bg-gradient-to-r ${toneMap[a.tone]}`} style={{ width: `${a.load}%` }} />
            </div>
            <p className="text-xs text-slate-400">{a.tasks}</p>
          </Card>
        ))}

        <Card className="p-6 flex flex-col items-center justify-center text-center border-dashed border-white/15">
          <Sparkles size={22} className="text-amber-400 mb-3" />
          <p className="font-medium mb-1">Deploy a new agent</p>
          <p className="text-sm text-slate-400 mb-4">Configure custom agents for new departments or workflows.</p>
          <button className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition">Configure Agent</button>
        </Card>
      </div>

      <Card className="p-5 mt-6">
        <p className="font-medium text-sm mb-4">Recent Agent Decisions (Audit Log)</p>
        <div className="space-y-2">
          {[
            { a: "Routing Agent", action: "Routed NPK-2026-08902 → Jal Nigam, Zone 4 (Critical)", time: "Just now" },
            { a: "Escalation Agent", action: "Flagged NPK-2026-08605 (PWD) — risk score 84", time: "3m ago" },
            { a: "Policy Agent", action: "Drafted response template for ration card category", time: "8m ago" },
            { a: "Analytics Agent", action: "Updated Ward 4 heatmap value to 91 (Critical)", time: "14m ago" },
          ].map((l, i) => (
            <div key={i} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-sm">
              <div className="flex items-center gap-3 min-w-0">
                <Bot size={14} className="text-amber-400 flex-shrink-0" />
                <span className="text-slate-300 truncate"><span className="text-slate-200 font-medium">{l.a}:</span> {l.action}</span>
              </div>
              <span className="text-xs text-slate-400 flex-shrink-0">{l.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------- App Root ---------------- */

export default function App() {
  const [page, setPage] = useState("landing");
  return (
    <Shell page={page} setPage={setPage}>
      {page === "landing" && <Landing setPage={setPage} />}
      {page === "citizen" && <Citizen />}
      {page === "officer" && <Officer />}
      {page === "admin" && <Admin />}
      {page === "agents" && <AgentCenter />}
    </Shell>
  );
}
