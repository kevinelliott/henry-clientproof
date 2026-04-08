"use client";
import Link from "next/link";
import { useState } from "react";

const testimonials = [
  { id: 1, name: "Sarah Chen", company: "Flowstate", role: "CEO", stars: 5, text: "ClientProof cut our testimonial collection time from weeks to days. Worth every penny.", initials: "SC", color: "#7C3AED", date: "2 days ago" },
  { id: 2, name: "Marcus Rivera", company: "Shiptrack", role: "Founder", stars: 5, text: "I sent 1 link and got 14 testimonials in 48 hours. My old way was 2 months of follow-up emails.", initials: "MR", color: "#2563EB", date: "3 days ago" },
  { id: 3, name: "Priya Nair", company: "Loopify", role: "CMO", stars: 5, text: "The embed widget looks beautiful on our pricing page. Conversion is up 12%.", initials: "PN", color: "#059669", date: "5 days ago" },
  { id: 4, name: "Tom Walsh", company: "Walsh Digital", role: "Owner", stars: 4, text: "My agency uses this for every client now. Just works.", initials: "TW", color: "#D97706", date: "1 week ago" },
  { id: 5, name: "Elena Kovacs", company: "Buildly", role: "CTO", stars: 5, text: "The response rate improvement was immediate. Clients actually fill it out because it takes 60 seconds, not 10 minutes.", initials: "EK", color: "#DC2626", date: "1 week ago" },
  { id: 6, name: "James Park", company: "LaunchFast", role: "Founder", stars: 5, text: "I was skeptical but after collecting 20 testimonials in a week I was sold. This is the product.", initials: "JP", color: "#0891B2", date: "2 weeks ago" },
];

const navItems = [
  { label: "Dashboard", icon: "🏠", href: "#", active: false },
  { label: "Collection Links", icon: "🔗", href: "#", active: true },
  { label: "Testimonials", icon: "⭐", href: "#", active: false },
  { label: "Embed", icon: "📦", href: "#", active: false },
  { label: "Settings", icon: "⚙️", href: "#", active: false },
];

export default function DemoPage() {
  const [activeNav, setActiveNav] = useState("Collection Links");
  const [copied, setCopied] = useState(false);

  function copyLink() {
    navigator.clipboard.writeText("https://clientproof.app/collect/flowstate-prod");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8FAFC", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* Top bar */}
      <div className="h-14 bg-white border-b flex items-center justify-between px-6 z-50 sticky top-0" style={{ borderColor: "#E2E8F0" }}>
        <div className="flex items-center gap-6">
          <div className="text-lg font-bold" style={{ color: "#1E293B" }}>
            Client<span style={{ color: "#F59E0B" }}>Proof</span>
          </div>
          <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: "#FEF3C7", color: "#92400E" }}>Demo Mode</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm hover:opacity-70 transition-opacity" style={{ color: "#64748B" }}>← Back to site</Link>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: "#F59E0B" }}>A</div>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-56 bg-white border-r flex-shrink-0 hidden md:flex flex-col" style={{ borderColor: "#E2E8F0" }}>
          <div className="p-4 border-b" style={{ borderColor: "#E2E8F0" }}>
            <div className="flex items-center gap-3 p-2 rounded-lg" style={{ backgroundColor: "#FFFBEB" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: "#F59E0B" }}>A</div>
              <div>
                <div className="text-sm font-semibold" style={{ color: "#1E293B" }}>Acme Corp</div>
                <div className="text-xs" style={{ color: "#64748B" }}>Pro Plan</div>
              </div>
            </div>
          </div>
          <nav className="p-3 flex-1">
            {navItems.map(item => (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left mb-1 transition-colors"
                style={{
                  backgroundColor: activeNav === item.label ? "#FFFBEB" : "transparent",
                  color: activeNav === item.label ? "#92400E" : "#475569",
                }}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t" style={{ borderColor: "#E2E8F0" }}>
            <div className="text-xs mb-2 font-medium" style={{ color: "#64748B" }}>Monthly usage</div>
            <div className="h-2 rounded-full" style={{ backgroundColor: "#E2E8F0" }}>
              <div className="h-2 rounded-full" style={{ backgroundColor: "#F59E0B", width: "38%" }}></div>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs" style={{ color: "#64748B" }}>19 collected</span>
              <span className="text-xs" style={{ color: "#64748B" }}>∞ limit</span>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Links Sent", value: "23", icon: "📬", delta: "+3 today" },
              { label: "Submitted", value: "18", icon: "✅", delta: "+2 today" },
              { label: "Response Rate", value: "78%", icon: "📈", delta: "+5% vs last week" },
              { label: "Avg Rating", value: "4.8★", icon: "⭐", delta: "From 18 reviews" },
            ].map(stat => (
              <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm" style={{ border: "1px solid #E2E8F0" }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm" style={{ color: "#64748B" }}>{stat.label}</span>
                  <span className="text-lg">{stat.icon}</span>
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: "#1E293B" }}>{stat.value}</div>
                <div className="text-xs" style={{ color: "#22C55E" }}>{stat.delta}</div>
              </div>
            ))}
          </div>

          {/* Collection Link Card */}
          <div className="bg-white rounded-xl shadow-sm mb-6" style={{ border: "1px solid #E2E8F0" }}>
            <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: "#E2E8F0" }}>
              <h2 className="font-semibold" style={{ color: "#1E293B" }}>Collection Links</h2>
              <button className="text-sm text-white px-3 py-1.5 rounded-lg font-medium" style={{ backgroundColor: "#F59E0B" }}>
                + New Link
              </button>
            </div>
            <div className="p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl" style={{ backgroundColor: "#FFFBEB", border: "1px solid #FDE68A" }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold" style={{ backgroundColor: "#F59E0B" }}>🔗</div>
                  <div>
                    <div className="font-semibold" style={{ color: "#1E293B" }}>Main Collection — Flowstate</div>
                    <div className="text-sm mb-2" style={{ color: "#64748B" }}>clientproof.app/collect/flowstate-prod</div>
                    <div className="flex flex-wrap gap-3 text-xs">
                      <span className="px-2 py-1 rounded-full font-medium" style={{ backgroundColor: "#DBEAFE", color: "#1D4ED8" }}>23 sent</span>
                      <span className="px-2 py-1 rounded-full font-medium" style={{ backgroundColor: "#DCFCE7", color: "#15803D" }}>18 submitted</span>
                      <span className="px-2 py-1 rounded-full font-medium" style={{ backgroundColor: "#FEF3C7", color: "#92400E" }}>78% response rate</span>
                      <span className="px-2 py-1 rounded-full font-medium" style={{ backgroundColor: "#F1F5F9", color: "#475569" }}>Active</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={copyLink}
                    className="text-sm px-3 py-2 rounded-lg font-medium transition-colors"
                    style={{ backgroundColor: copied ? "#DCFCE7" : "#F1F5F9", color: copied ? "#15803D" : "#475569" }}
                  >
                    {copied ? "✓ Copied!" : "Copy link"}
                  </button>
                  <Link href="/submit/demo" className="text-sm px-3 py-2 rounded-lg font-medium text-white" style={{ backgroundColor: "#F59E0B" }}>
                    Preview →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Testimonials */}
          <div className="bg-white rounded-xl shadow-sm" style={{ border: "1px solid #E2E8F0" }}>
            <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: "#E2E8F0" }}>
              <div>
                <h2 className="font-semibold" style={{ color: "#1E293B" }}>Recent Testimonials</h2>
                <p className="text-sm" style={{ color: "#64748B" }}>18 total · sorted by newest</p>
              </div>
              <Link href="/embed/demo" className="text-sm font-medium hover:opacity-70 transition-opacity" style={{ color: "#F59E0B" }}>
                View embed →
              </Link>
            </div>
            <div className="p-4 grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {testimonials.map(t => (
                <div key={t.id} className="rounded-xl p-4 border transition-shadow hover:shadow-md" style={{ border: "1px solid #E2E8F0" }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} style={{ color: i < t.stars ? "#F59E0B" : "#E2E8F0", fontSize: "14px" }}>★</span>
                      ))}
                    </div>
                    <span className="text-xs" style={{ color: "#94A3B8" }}>{t.date}</span>
                  </div>
                  <p className="text-sm mb-4 leading-relaxed" style={{ color: "#334155" }}>&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: t.color }}>
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold" style={{ color: "#1E293B" }}>{t.name}</div>
                      <div className="text-xs" style={{ color: "#64748B" }}>{t.role} @ {t.company}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
